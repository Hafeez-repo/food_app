"""
AI Chef Food Recommender route powered by Google Gemini API.
Recommends dishes & closing-hour offers grounded in the live database/catalog
based on user's mood, taste preferences, and budget.
"""
import json
import os
import re
import urllib.error
import urllib.parse
import urllib.request
from typing import List, Optional

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from database.connection import get_db
from database.seed import (
    DEFAULT_FOODS,
    DEFAULT_OFFER_FOODS,
    DEFAULT_OFFER_FOODS_BY_ID,
    DEFAULT_RESTAURANTS,
)
from models.models import Food

router = APIRouter(prefix="/api/ai-chef", tags=["ai-chef"])

GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "").strip()

GEMINI_MODELS = [
    "gemini-3-flash-preview",
    "gemini-flash-lite-latest",
    "gemini-3.8-flash",
    "gemma-4-26b-a4b-it",
]

_RESTAURANT_MAP = {r["id"]: r["name"] for r in DEFAULT_RESTAURANTS}


class ChatHistoryItem(BaseModel):
    role: str  # "user" | "assistant"
    text: str


class AIChefRequest(BaseModel):
    message: str
    history: List[ChatHistoryItem] = []
    budget: Optional[float] = None


def _build_redirect_url(item: dict) -> str:
    if item.get("isOffer"):
        params = urllib.parse.urlencode(
            {
                "hotel": item.get("restaurant") or "All Hotels",
                "q": item.get("name") or "",
            }
        )
        return f"/offers?{params}"
    slug = item.get("categorySlug") or "all"
    params = urllib.parse.urlencode({"q": item.get("name") or ""})
    return f"/category/{slug}?{params}"


def _load_catalog(db: Optional[Session]) -> List[dict]:
    """Load complete catalog (regular dishes + closing offers) from DB or fallback seed."""
    catalog: List[dict] = []
    seen_ids = set()

    if db is not None:
        try:
            foods = db.query(Food).all()
            for f in foods:
                offer_meta = DEFAULT_OFFER_FOODS_BY_ID.get(f.id)
                rest_name = (
                    f.restaurant_rel.name
                    if f.restaurant_rel
                    else (
                        offer_meta["restaurant_name"]
                        if offer_meta
                        else _RESTAURANT_MAP.get(f.restaurant_id, f"{f.category} Kitchen")
                    )
                )
                entry = {
                    "id": f.id,
                    "name": f.name,
                    "description": f.description or "",
                    "price": float(f.price),
                    "originalPrice": float(offer_meta["original_price"]) if offer_meta else None,
                    "discountPercent": offer_meta["discount_percent"] if offer_meta else None,
                    "closingTime": offer_meta["closing_time"] if offer_meta else None,
                    "isOffer": bool(offer_meta),
                    "rating": float(f.rating or 4.5),
                    "badge": f.badge,
                    "isVeg": bool(f.is_veg),
                    "category": f.category,
                    "categorySlug": f.category_slug,
                    "restaurant": rest_name,
                    "image": f.image,
                }
                entry["redirectUrl"] = _build_redirect_url(entry)
                catalog.append(entry)
                seen_ids.add(f.id)
        except Exception:
            pass

    # Ensure fallback regular foods & all closing-hour offers are present
    for f in DEFAULT_FOODS:
        if f["id"] not in seen_ids:
            entry = {
                "id": f["id"],
                "name": f["name"],
                "description": f.get("description", ""),
                "price": float(f["price"]),
                "originalPrice": None,
                "discountPercent": None,
                "closingTime": None,
                "isOffer": False,
                "rating": float(f.get("rating", 4.5)),
                "badge": f.get("badge"),
                "isVeg": bool(f.get("is_veg", True)),
                "category": f["category"],
                "categorySlug": f["category_slug"],
                "restaurant": _RESTAURANT_MAP.get(f.get("restaurant_id"), f"{f['category']} Kitchen"),
                "image": f.get("image"),
            }
            entry["redirectUrl"] = _build_redirect_url(entry)
            catalog.append(entry)
            seen_ids.add(f["id"])

    for o in DEFAULT_OFFER_FOODS:
        if o["id"] not in seen_ids:
            entry = {
                "id": o["id"],
                "name": o["name"],
                "description": o.get("description", ""),
                "price": float(o["price"]),
                "originalPrice": float(o["original_price"]),
                "discountPercent": o["discount_percent"],
                "closingTime": o["closing_time"],
                "isOffer": True,
                "rating": float(o.get("rating", 4.8)),
                "badge": o.get("badge"),
                "isVeg": bool(o.get("is_veg", True)),
                "category": o["category"],
                "categorySlug": o["category_slug"],
                "restaurant": o["restaurant_name"],
                "image": o.get("image"),
            }
            entry["redirectUrl"] = _build_redirect_url(entry)
            catalog.append(entry)
            seen_ids.add(o["id"])

    return catalog


def _extract_budget(message: str, explicit_budget: Optional[float]) -> Optional[float]:
    if explicit_budget is not None and explicit_budget > 0:
        return float(explicit_budget)

    patterns = [
        r"(?:under|below|within|max|budget(?:\s+of)?|less\s+than|upto|up\s+to|rs\.?|inr|₹)\s*₹?\s*(\d{2,5})",
        r"₹\s*(\d{2,5})",
        r"(\d{2,5})\s*(?:rs|rupees|inr|budget)",
    ]
    lower = message.lower()
    for pat in patterns:
        match = re.search(pat, lower)
        if match:
            try:
                val = float(match.group(1))
                if 30 <= val <= 50000:
                    return val
            except ValueError:
                pass
    return None


def _strip_json_fences(raw: str) -> str:
    cleaned = raw.strip()
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned)
        cleaned = re.sub(r"\s*```$", "", cleaned)
    return cleaned.strip()


def _local_smart_recommend(
    message: str,
    catalog: List[dict],
    budget: Optional[float],
) -> tuple[str, List[dict]]:
    """Deterministic mood/taste/budget fallback if Gemini is temporarily busy."""
    q = message.lower()
    pool = [item for item in catalog if budget is None or item["price"] <= budget]
    if not pool:
        pool = sorted(catalog, key=lambda x: x["price"])[:4]

    veg_only = any(w in q for w in ("veg only", "pure veg", "vegetarian", "vegan")) and "non" not in q
    if veg_only:
        veg_pool = [i for i in pool if i["isVeg"]]
        if veg_pool:
            pool = veg_pool

    mood_keywords = {
        "spicy": ["spicy", "fiery", "peri", "masala", "schezwan", "chili", "chilli", "biryani", "tandoori", "wings"],
        "hot": ["spicy", "masala", "tandoori", "biryani", "noodles", "chai"],
        "comfort": ["cheese", "butter", "makhani", "biryani", "pasta", "dal", "chocolate", "maggi", "brownie"],
        "tired": ["biryani", "dal", "butter", "bowl", "comfort", "coffee", "chai", "maggi"],
        "sad": ["chocolate", "cake", "tiramisu", "brownie", "ice cream", "pizza", "burger", "kunafa"],
        "happy": ["pizza", "platter", "feast", "biryani", "sundae", "shake", "mandi"],
        "party": ["pizza", "platter", "bucket", "wings", "burger", "feast", "al-faham", "mandi"],
        "sweet": ["cake", "tiramisu", "chocolate", "ice cream", "gelato", "churro", "mango", "rasmalai", "kunafa", "brownie"],
        "dessert": ["cake", "tiramisu", "gelato", "churro", "gulab", "brownie", "kunafa"],
        "light": ["dosa", "idli", "salad", "momos", "mojito", "wrap", "falafel", "hummus"],
        "healthy": ["veggie", "idli", "dosa", "salad", "falafel", "mint", "hummus"],
        "cheesy": ["pizza", "margherita", "cheese", "formaggi", "burger", "garlic", "fries", "maggi"],
        "offer": ["offer-", "save food", "closing", "discount", "surplus"],
        "cheap": ["offer-", "samosa", "idli", "dosa", "mojito", "fries", "vada", "chai", "tikki"],
        "budget": ["under ₹99", "under ₹149", "under ₹199", "samosa", "fries", "maggi", "shawarma", "chai", "tikki"],
        "snack": ["snacks", "fries", "samosa", "maggi", "pav bhaji", "popcorn", "breadsticks", "vada pav", "wings", "chaat"],
        "arabian": ["arabian", "shawarma", "al-faham", "mandi", "hummus", "falafel", "tawook", "kunafa", "kuboos"],
        "midnight": ["midnight", "shawarma", "fries", "maggi", "burger", "wings", "brownie", "coffee", "biryani", "kunafa"],
        "late": ["midnight", "shawarma", "fries", "maggi", "burger", "wings", "brownie", "coffee"],
        "night": ["midnight", "shawarma", "fries", "maggi", "burger", "wings", "brownie", "coffee"],
        "rain": ["samosa", "chai", "coffee", "noodles", "momos", "bhature", "maggi", "vada pav"],
        "drink": ["shake", "coffee", "mojito", "cooler", "badam", "chai"],
    }

    tokens = set(re.findall(r"[a-z]+", q))
    expanded_terms = set(tokens)
    for key, extras in mood_keywords.items():
        if key in q:
            expanded_terms.update(extras)

    scored = []
    for item in pool:
        blob = " ".join([
            item["id"],
            item["name"],
            item["description"],
            item["category"],
            item["restaurant"],
            item.get("badge") or "",
        ]).lower()
        score = sum(3 for term in expanded_terms if len(term) > 2 and term in blob)
        if item.get("isOffer"):
            score += 1  # gentle boost for eco savings
        score += item.get("rating", 4.5) * 0.2
        scored.append((score, item))

    scored.sort(key=lambda x: (-x[0], x[1]["price"]))
    picks = [x[1] for x in scored[:6]]

    if budget is not None:
        affordable = [p for p in picks if p["price"] <= budget]
        if affordable:
            reply = (
                f"Here are my top picks from our kitchen under ₹{int(budget)}! "
                "Tap any dish card below to jump straight to it."
            )
            picks = affordable
        else:
            lowest = min(catalog, key=lambda x: x["price"])
            reply = (
                f"Our lowest-priced dish starts at ₹{int(lowest['price'])}. "
                "Here are the closest budget-friendly options for you!"
            )
    else:
        reply = (
            "Here are some hand-picked dishes from FoodieExpress matching your cravings! "
            "Click any dish card below to view or order it."
        )

    return reply, picks


def _call_gemini(
    message: str,
    history: List[ChatHistoryItem],
    catalog: List[dict],
    budget: Optional[float],
) -> tuple[Optional[str], List[str], Optional[float], Optional[str]]:
    """
    Call Gemini REST API across our fallback model list.
    Returns (reply_text, recommended_ids, detected_budget, model_used).
    """
    api_key = os.environ.get("GEMINI_API_KEY", GEMINI_API_KEY).strip()
    if not api_key:
        return None, [], budget, None

    # Pre-filter or sort catalog concisely so prompt stays compact & fast
    relevant_items = catalog
    if budget is not None:
        within = [i for i in catalog if i["price"] <= budget]
        if within:
            relevant_items = within

    catalog_lines = []
    for i in relevant_items:
        veg_label = "Veg" if i["isVeg"] else "Non-Veg"
        offer_tag = f" [CLOSING OFFER {i['discountPercent']}% OFF from {i['restaurant']}]" if i.get("isOffer") else ""
        catalog_lines.append(
            f"{i['id']} | {i['name']} | ₹{int(i['price'])} | {veg_label} | {i['category']} | {i['restaurant']}{offer_tag}"
        )

    history_lines = []
    for h in history[-6:]:
        speaker = "Customer" if h.role == "user" else "Chef Aria"
        history_lines.append(f"{speaker}: {h.text}")
    history_block = "\n".join(history_lines) if history_lines else "None"

    budget_instruction = (
        f"STRICT BUDGET: Only recommend items with price <= ₹{int(budget)}."
        if budget is not None
        else "If the customer states a budget (e.g. under 250), strictly pick items <= that budget and put the number in detected_budget."
    )

    system_prompt = (
        "You are Chef Aria, the warm, friendly AI food concierge for FoodieExpress.\n"
        "A customer tells you their mood, taste cravings, dietary preference, snacks/Arabian/midnight cravings, or budget.\n"
        f"{budget_instruction}\n"
        "Pick 4 to 6 BEST matching dishes strictly using exact IDs from the MENU CATALOG below (include a tasty mix across regular dishes, snacks, Arabian items, and closing-hour offers when relevant).\n"
        "Return ONLY valid JSON with this exact shape:\n"
        '{"reply": "friendly 2-3 sentence chef response tailored to their mood/taste/budget", '
        '"detected_budget": null or number, '
        '"recommended_ids": ["id1", "id2", "id3", "id4", "id5"]}\n\n'
        "MENU CATALOG:\n" + "\n".join(catalog_lines)
    )

    user_prompt = (
        f"Recent conversation:\n{history_block}\n\n"
        f"Customer message: {message}"
    )

    for model in GEMINI_MODELS:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
        payload_dict = {
            "contents": [
                {
                    "role": "user",
                    "parts": [{"text": f"{system_prompt}\n\n{user_prompt}"}],
                }
            ]
        }
        if model.startswith("gemini-"):
            payload_dict["generationConfig"] = {
                "temperature": 0.6,
                "responseMimeType": "application/json",
            }

        req = urllib.request.Request(
            url,
            data=json.dumps(payload_dict).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST",
        )

        try:
            with urllib.request.urlopen(req, timeout=8) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                candidates = data.get("candidates") or []
                if not candidates:
                    continue
                parts = candidates[0].get("content", {}).get("parts") or []
                raw_text = "".join(p.get("text", "") for p in parts if isinstance(p, dict))
                if not raw_text:
                    continue
                parsed = json.loads(_strip_json_fences(raw_text))
                reply_text = str(parsed.get("reply") or "").strip()
                rec_ids = [str(rid) for rid in (parsed.get("recommended_ids") or [])]
                det_budget = parsed.get("detected_budget")
                try:
                    det_budget = float(det_budget) if det_budget is not None else budget
                except (TypeError, ValueError):
                    det_budget = budget
                if reply_text:
                    return reply_text, rec_ids, det_budget, model
        except Exception:
            continue

    return None, [], budget, None


@router.post("")
def ask_ai_chef(
    body: AIChefRequest,
    db: Session = Depends(get_db),
):
    """
    Conversational AI Food Agent:
    Understands mood, taste, diet, and budget; returns Chef reply + clickable catalog cards.
    """
    message = (body.message or "").strip()
    if not message:
        return {
            "reply": "Tell me your mood, taste cravings, or budget (for example: 'spicy food under ₹250' or 'sweet comfort dessert') and I will pick the best dishes for you!",
            "detected_budget": body.budget,
            "recommendations": [],
            "model_used": "greeting",
        }

    catalog = _load_catalog(db)
    catalog_by_id = {item["id"]: item for item in catalog}
    inferred_budget = _extract_budget(message, body.budget)

    reply, rec_ids, model_budget, model_used = _call_gemini(
        message=message,
        history=body.history,
        catalog=catalog,
        budget=inferred_budget,
    )

    final_budget = inferred_budget if inferred_budget is not None else model_budget

    recommendations: List[dict] = []
    seen = set()
    for rid in rec_ids:
        item = catalog_by_id.get(rid)
        if item and rid not in seen:
            if final_budget is None or item["price"] <= final_budget:
                recommendations.append(item)
                seen.add(rid)

    # Guarantee valid grounded recommendations even if Gemini returned invalid/over-budget IDs or timed out
    if not reply or not recommendations:
        fallback_reply, fallback_picks = _local_smart_recommend(message, catalog, final_budget)
        if not reply:
            reply = fallback_reply
            model_used = model_used or "smart-fallback"
        if not recommendations:
            recommendations = fallback_picks

    return {
        "reply": reply,
        "detected_budget": final_budget,
        "recommendations": recommendations[:6],
        "model_used": model_used or "gemini",
    }
