// Centralized Food, Restaurant, and Category Dataset for FoodieExpress

export const CATEGORY_DATA = {
  pizza: {
    name: 'Pizza',
    icon: '🍕',
    slug: 'pizza',
    tagline: 'Hot, cheesy, and freshly baked artisan slices',
    description: 'Crispy stone-baked crusts loaded with rich Italian sauces, premium mozzarella, and garden-fresh toppings.',
    items: [
      {
        id: 'piz-1',
        name: 'Margherita Supreme',
        description: 'San Marzano tomato sauce, fresh buffalo mozzarella, extra virgin olive oil, and aromatic sweet basil.',
        price: 299,
        rating: 4.9,
        reviews: 218,
        prepTime: '20-25 min',
        badge: 'Bestseller',
        isVeg: true,
        category: 'Pizza',
        categorySlug: 'pizza',
        image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'piz-2',
        name: 'Double Pepperoni Feast',
        description: 'Generous layers of spicy Italian pepperoni, melted whole-milk mozzarella, and oregano on hand-tossed dough.',
        price: 389,
        rating: 4.8,
        reviews: 340,
        prepTime: '20-30 min',
        badge: 'Popular',
        isVeg: false,
        category: 'Pizza',
        categorySlug: 'pizza',
        image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'piz-3',
        name: 'Smoky BBQ Chicken',
        description: 'Tender grilled chicken breast, smoky house BBQ sauce, red onion crisps, cilantro, and smoked gouda cheese.',
        price: 399,
        rating: 4.7,
        reviews: 195,
        prepTime: '25-30 min',
        badge: "Chef's Special",
        isVeg: false,
        category: 'Pizza',
        categorySlug: 'pizza',
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'piz-4',
        name: 'Truffle Wild Mushroom',
        description: 'Portobello & cremini mushrooms with black truffle oil drizzle, fontina cheese, and fresh thyme.',
        price: 429,
        rating: 4.9,
        reviews: 164,
        prepTime: '25-35 min',
        badge: 'Gourmet',
        isVeg: true,
        category: 'Pizza',
        categorySlug: 'pizza',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'piz-5',
        name: 'Quattro Formaggi',
        description: 'Four cheese blend of gorgonzola, parmesan reggiano, fresh mozzarella, and creamy ricotta.',
        price: 369,
        rating: 4.6,
        reviews: 112,
        prepTime: '20-25 min',
        badge: 'Classic',
        isVeg: true,
        category: 'Pizza',
        categorySlug: 'pizza',
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'piz-6',
        name: 'Garden Veggie Harvest',
        description: 'Bell peppers, red onions, kalamata olives, sun-dried tomatoes, roasted garlic, and baby spinach.',
        price: 329,
        rating: 4.7,
        reviews: 143,
        prepTime: '20-25 min',
        badge: 'Healthy Choice',
        isVeg: true,
        category: 'Pizza',
        categorySlug: 'pizza',
        image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'piz-7',
        name: 'Paneer Tikka Makhani Pizza',
        description: 'Spiced tandoori paneer cubes, makhani gravy sauce base, diced bell peppers, onion, and liquid cheese.',
        price: 359,
        rating: 4.9,
        reviews: 275,
        prepTime: '20-25 min',
        badge: 'Desi Fusion 🔥',
        isVeg: true,
        category: 'Pizza',
        categorySlug: 'pizza',
        image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'piz-8',
        name: 'Fiery Peri Peri Chicken Pizza',
        description: 'Succulent peri-peri chicken chunks, jalapenos, red paprika, mozzarella, and spicy peri-peri drizzle.',
        price: 419,
        rating: 4.8,
        reviews: 210,
        prepTime: '20-30 min',
        badge: 'Spicy Delight',
        isVeg: false,
        category: 'Pizza',
        categorySlug: 'pizza',
        image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  burger: {
    name: 'Burger',
    icon: '🍔',
    slug: 'burger',
    tagline: 'Juicy, flame-grilled gourmet smash burgers & buns',
    description: 'Prime patties, crispy toasted brioche buns, melted cheddar, and secret house sauces made fresh to order.',
    items: [
      {
        id: 'brg-1',
        name: 'Classic Smash Cheeseburger',
        description: 'Double juicy patties, aged cheddar, caramelized onions, crisp pickles, and secret burger sauce on toasted brioche.',
        price: 249,
        rating: 4.9,
        reviews: 420,
        prepTime: '15-20 min',
        badge: 'Bestseller',
        isVeg: false,
        category: 'Burger',
        categorySlug: 'burger',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'brg-2',
        name: 'Smoky Bacon BBQ Burger',
        description: 'Crisp smoked bacon, crispy onion rings, sharp cheddar cheese, and smoky chipotle BBQ glaze.',
        price: 299,
        rating: 4.8,
        reviews: 285,
        prepTime: '15-25 min',
        badge: 'Popular',
        isVeg: false,
        category: 'Burger',
        categorySlug: 'burger',
        image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'brg-3',
        name: 'Crispy Buttermilk Chicken',
        description: 'Golden fried chicken breast tossed in hot honey, house slaw, spicy mayo, and pickles on a buttered sesame bun.',
        price: 279,
        rating: 4.9,
        reviews: 310,
        prepTime: '15-20 min',
        badge: "Chef's Special",
        isVeg: false,
        category: 'Burger',
        categorySlug: 'burger',
        image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'brg-4',
        name: 'Truffle Mushroom Swiss',
        description: 'Sautéed forest mushrooms, melted Swiss emmental, truffle aioli, and baby arugula on a brioche bun.',
        price: 319,
        rating: 4.7,
        reviews: 178,
        badge: 'Gourmet',
        prepTime: '20-25 min',
        isVeg: false,
        category: 'Burger',
        categorySlug: 'burger',
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'brg-5',
        name: 'Spicy Paneer Royale Burger',
        description: 'Crispy golden fried cottage cheese patty infused with peri-peri marinade, lettuce, and mint mayo.',
        price: 219,
        rating: 4.8,
        reviews: 345,
        prepTime: '15-20 min',
        badge: 'Desi Favorite',
        isVeg: true,
        category: 'Burger',
        categorySlug: 'burger',
        image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'brg-6',
        name: 'Firehouse Jalapeño Burger',
        description: 'Spiced beef patty with pepper jack cheese, grilled jalapeños, habanero salsa, and crispy tortilla strips.',
        price: 269,
        rating: 4.6,
        reviews: 142,
        prepTime: '15-20 min',
        badge: 'Spicy 🔥',
        isVeg: false,
        category: 'Burger',
        categorySlug: 'burger',
        image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'brg-7',
        name: 'Crispy Maharaja Chicken Burger',
        description: 'Double layer crispy fried chicken patties, habanero cheese sauce, fresh lettuce, and pickled gherkins.',
        price: 329,
        rating: 4.9,
        reviews: 380,
        prepTime: '15-20 min',
        badge: 'King Size',
        isVeg: false,
        category: 'Burger',
        categorySlug: 'burger',
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'brg-8',
        name: 'Crispy Aloo Tikki Supreme',
        description: 'Spiced golden potato patty, sliced tomatoes, onions, sweet and spicy chutneys on a sesame toasted bun.',
        price: 149,
        rating: 4.7,
        reviews: 490,
        prepTime: '10-15 min',
        badge: 'Budget Pick',
        isVeg: true,
        category: 'Burger',
        categorySlug: 'burger',
        image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'brg-9',
        name: 'Crispy Aloo Tikki Value Burger',
        description: 'Crunchy herb-spiced potato patty with tangy tomato mayo and crisp onions in a toasted sesame bun.',
        price: 89,
        rating: 4.7,
        reviews: 410,
        prepTime: '10-12 min',
        badge: 'Under ₹99 • Value Hit',
        isVeg: true,
        category: 'Burger',
        categorySlug: 'burger',
        restaurant: 'The Burger Club',
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  indian: {
    name: 'Biryani & Indian',
    icon: '🍛',
    slug: 'indian',
    tagline: 'Rich, aromatic curries, clay-oven tandoori & fragrant biryanis',
    description: 'Authentic spice blends slow-cooked with fresh ingredients, served with warm butter naans and fragrant basmati rice.',
    items: [
      {
        id: 'ind-1',
        name: 'Royal Butter Chicken (Murgh Makhani)',
        description: 'Tender tandoor-roasted chicken in a rich, creamy tomato and cashew nut gravy infused with fenugreek and butter.',
        price: 349,
        rating: 4.9,
        reviews: 512,
        prepTime: '25-30 min',
        badge: 'Bestseller',
        isVeg: false,
        category: 'Biryani & Indian',
        categorySlug: 'indian',
        image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'ind-2',
        name: 'Paneer Tikka Masala',
        description: 'Marinated cottage cheese cubes chargrilled and simmered in a spiced onion-tomato gravy with bell peppers.',
        price: 299,
        rating: 4.8,
        reviews: 290,
        prepTime: '20-25 min',
        badge: 'Vegetarian Special',
        isVeg: true,
        category: 'Biryani & Indian',
        categorySlug: 'indian',
        image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'ind-3',
        name: 'Hyderabadi Dum Chicken Biryani',
        description: 'Long-grain fragrant basmati rice layered with spiced marinated tender chicken, fried onions, mint, and saffron.',
        price: 379,
        rating: 4.9,
        reviews: 640,
        prepTime: '25-35 min',
        badge: 'Signature Dish',
        isVeg: false,
        category: 'Biryani & Indian',
        categorySlug: 'indian',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'ind-4',
        name: 'Dal Makhani with 2 Garlic Naans',
        description: 'Black lentils slow-cooked overnight with creamy butter and tomatoes, served with hot clay-oven garlic naans.',
        price: 269,
        rating: 4.8,
        reviews: 235,
        prepTime: '20-25 min',
        badge: 'Classic Comfort',
        isVeg: true,
        category: 'Biryani & Indian',
        categorySlug: 'indian',
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'ind-5',
        name: 'Kashmiri Mutton Rogan Josh',
        description: 'Slow-braised lamb chunks in an aromatic gravy scented with Kashmiri red chilies, cardamom, and fennel.',
        price: 449,
        rating: 4.9,
        reviews: 174,
        prepTime: '30-40 min',
        badge: "Chef's Choice",
        isVeg: false,
        category: 'Biryani & Indian',
        categorySlug: 'indian',
        image: 'https://www.themealdb.com/images/media/meals/vvstvq1487342592.jpg'
      },
      {
        id: 'ind-6',
        name: 'Crispy Samosa Chaat',
        description: 'Golden spiced potato samosas crushed and layered with chickpeas, yogurt, tamarind, and mint chutneys.',
        price: 149,
        rating: 4.7,
        reviews: 215,
        prepTime: '15-20 min',
        badge: 'Street Food',
        isVeg: true,
        category: 'Biryani & Indian',
        categorySlug: 'indian',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'ind-7',
        name: 'Amritsari Chole Bhature Combo',
        description: 'Piping hot fluffy fried bhature served with spicy chickpea curry, pickled onions, and mint chutney.',
        price: 199,
        rating: 4.9,
        reviews: 410,
        prepTime: '15-20 min',
        badge: 'Popular Breakfast',
        isVeg: true,
        category: 'Biryani & Indian',
        categorySlug: 'indian',
        image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'ind-8',
        name: 'Tandoori Chicken Platter (Full)',
        description: 'Whole spring chicken marinated in Kashmiri spices and yogurt, chargrilled to perfection with onion rings & lemon.',
        price: 499,
        rating: 4.9,
        reviews: 320,
        prepTime: '25-30 min',
        badge: 'Party Platter',
        isVeg: false,
        category: 'Biryani & Indian',
        categorySlug: 'indian',
        image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'ind-9',
        name: 'Shahi Malai Kofta Curry',
        description: 'Melt-in-mouth cottage cheese and potato dumplings simmered in a velvety sweet cashew gravy.',
        price: 319,
        rating: 4.8,
        reviews: 180,
        prepTime: '20-25 min',
        badge: 'Royal Gravy',
        isVeg: true,
        category: 'Biryani & Indian',
        categorySlug: 'indian',
        image: 'https://www.themealdb.com/images/media/meals/xxpqsy1511452222.jpg'
      },
      {
        id: 'ind-10',
        name: 'Hyderabadi Veg Dum Biryani',
        description: 'Fresh vegetables, paneer cubes, and basmati rice slow-cooked in a sealed clay pot with saffron and spices.',
        price: 299,
        rating: 4.8,
        reviews: 295,
        prepTime: '25-30 min',
        badge: 'Veg Delight',
        isVeg: true,
        category: 'Biryani & Indian',
        categorySlug: 'indian',
        image: 'https://www.themealdb.com/images/media/meals/xrttsx1487339558.jpg'
      }
    ]
  },
  chinese: {
    name: 'Chinese & Asian',
    icon: '🥡',
    slug: 'chinese',
    tagline: 'Wok-tossed noodles, handcrafted dumplings & savory stir-fries',
    description: 'Authentic regional flavors prepared with wok hei technique, fresh scallions, ginger, garlic, and savory glazes.',
    items: [
      {
        id: 'chn-1',
        name: 'Kung Pao Chicken',
        description: 'Wok-seared diced chicken with roasted peanuts, chili peppers, scallions, and a sweet & tangy Sichuan sauce.',
        price: 319,
        rating: 4.8,
        reviews: 310,
        prepTime: '15-20 min',
        badge: 'Bestseller',
        isVeg: false,
        category: 'Chinese & Asian',
        categorySlug: 'chinese',
        image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'chn-2',
        name: 'Steamed Dim Sum Platter (8 pcs)',
        description: 'Assortment of handmade prawn dumplings, chicken momos, and vegetable crystal dim sums with spicy chili oil.',
        price: 349,
        rating: 4.9,
        reviews: 260,
        prepTime: '20-25 min',
        badge: "Chef's Special",
        isVeg: false,
        category: 'Chinese & Asian',
        categorySlug: 'chinese',
        image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'chn-3',
        name: 'Szechuan Dan Dan Noodles',
        description: 'Fresh springy wheat noodles in spicy sesame-chili broth topped with minced chicken, bok choy, and crushed peanuts.',
        price: 289,
        rating: 4.7,
        reviews: 195,
        prepTime: '15-20 min',
        badge: 'Spicy 🔥',
        isVeg: false,
        category: 'Chinese & Asian',
        categorySlug: 'chinese',
        image: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'chn-4',
        name: 'Chilli Chicken Dry',
        description: 'Crispy fried chicken tossed with green chilies, onions, bell peppers, and savory soy garlic sauce.',
        price: 299,
        rating: 4.9,
        reviews: 420,
        prepTime: '15-20 min',
        badge: 'Indo-Chinese Hit',
        isVeg: false,
        category: 'Chinese & Asian',
        categorySlug: 'chinese',
        image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'chn-5',
        name: 'Veg Schezwan Hakka Noodles',
        description: 'Wok-tossed noodles with shredded cabbage, bell peppers, carrots, spring onions, and spicy Schezwan sauce.',
        price: 229,
        rating: 4.8,
        reviews: 315,
        prepTime: '15-20 min',
        badge: 'Classic',
        isVeg: true,
        category: 'Chinese & Asian',
        categorySlug: 'chinese',
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'chn-6',
        name: 'Crispy Veg Spring Rolls (6 pcs)',
        description: 'Golden rolls stuffed with shredded cabbage, carrots, glass noodles, and shiitake mushrooms served with sweet chili dip.',
        price: 179,
        rating: 4.7,
        reviews: 180,
        prepTime: '10-15 min',
        badge: 'Vegetarian',
        isVeg: true,
        category: 'Chinese & Asian',
        categorySlug: 'chinese',
        image: 'https://images.unsplash.com/photo-1515022376298-7333f33e704b?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'chn-7',
        name: 'Veg Manchurian Gravy with Fried Rice',
        description: 'Golden vegetable dumplings in thick spicy garlic soy gravy, paired with wok-tossed vegetable fried rice.',
        price: 269,
        rating: 4.8,
        reviews: 240,
        prepTime: '20-25 min',
        badge: 'Value Meal',
        isVeg: true,
        category: 'Chinese & Asian',
        categorySlug: 'chinese',
        image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'chn-8',
        name: 'Steamed Chicken Momos with Red Chutney',
        description: 'Juicy spiced minced chicken wrapped in thin dough, steamed fresh and served with fiery red pepper chutney.',
        price: 189,
        rating: 4.9,
        reviews: 490,
        prepTime: '15-20 min',
        badge: 'Crowd Favorite',
        isVeg: false,
        category: 'Chinese & Asian',
        categorySlug: 'chinese',
        image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  rolls: {
    name: 'Rolls & Wraps',
    icon: '🌯',
    slug: 'rolls',
    tagline: 'Kathi rolls, toasted wraps & juicy shawarmas on the go',
    description: 'Hot parathas wrapped around succulent tandoori meats, spiced paneer, fresh onions, and tangy mint dips.',
    items: [
      {
        id: 'rol-1',
        name: 'Paneer Tikka Kathi Roll',
        description: 'Char-grilled cottage cheese cubes, sauteed bell peppers, and onion rings wrapped in a flaky layered paratha.',
        price: 189,
        rating: 4.9,
        reviews: 320,
        prepTime: '10-15 min',
        badge: 'Bestseller',
        isVeg: true,
        category: 'Rolls & Wraps',
        categorySlug: 'rolls',
        image: 'https://www.themealdb.com/images/media/meals/i8l2fu1763742525.jpg'
      },
      {
        id: 'rol-2',
        name: 'Butter Chicken Kathi Roll',
        description: 'Tender chicken tikka tossed in rich butter gravy wrapped with mint chutney in a buttered paratha.',
        price: 229,
        rating: 4.9,
        reviews: 450,
        prepTime: '10-15 min',
        badge: 'Chef Favorite',
        isVeg: false,
        category: 'Rolls & Wraps',
        categorySlug: 'rolls',
        image: 'https://www.themealdb.com/images/media/meals/kcv6hj1598733479.jpg'
      },
      {
        id: 'rol-3',
        name: 'Double Egg Double Chicken Roll',
        description: 'Flaky paratha coated with two eggs, filled with spiced roasted chicken and tangy lime-onion relish.',
        price: 239,
        rating: 4.8,
        reviews: 380,
        prepTime: '10-15 min',
        badge: 'Power Roll',
        isVeg: false,
        category: 'Rolls & Wraps',
        categorySlug: 'rolls',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'rol-4',
        name: 'Falafel & Hummus Pita Wrap',
        description: 'Crispy herb falafel bullets, creamy garlic hummus, pickled cucumbers, and tahini sauce in warm pita bread.',
        price: 199,
        rating: 4.7,
        reviews: 190,
        prepTime: '10-15 min',
        badge: 'Mediterranean',
        isVeg: true,
        category: 'Rolls & Wraps',
        categorySlug: 'rolls',
        image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'rol-5',
        name: 'Smoky Soya Chaap Roll',
        description: 'Tandoor chargrilled soya chaap marinated in tikka spices with creamy garlic mayo and pickled onions.',
        price: 179,
        rating: 4.8,
        reviews: 210,
        prepTime: '10-15 min',
        badge: 'High Protein Veg',
        isVeg: true,
        category: 'Rolls & Wraps',
        categorySlug: 'rolls',
        image: 'https://www.themealdb.com/images/media/meals/prrirc1763781360.jpg'
      },
      {
        id: 'rol-6',
        name: 'Mutton Seekh Kebab Roll',
        description: 'Juicy spiced minced mutton seekh kebab wrapped in a buttered rumali roti with green chutney.',
        price: 269,
        rating: 4.9,
        reviews: 270,
        prepTime: '15-20 min',
        badge: 'Royal Roll',
        isVeg: false,
        category: 'Rolls & Wraps',
        categorySlug: 'rolls',
        image: 'https://www.themealdb.com/images/media/meals/swo87v1763595282.jpg'
      }
    ]
  },
  'south-indian': {
    name: 'South Indian',
    icon: '🥞',
    slug: 'south-indian',
    tagline: 'Crispy golden dosas, fluffy idlis & steaming filter coffee',
    description: 'Fresh fermented rice-lentil batters cooked with pure ghee, served with rich sambar and coconut chutneys.',
    items: [
      {
        id: 'sth-1',
        name: 'Mysore Masala Dosa',
        description: 'Crispy fermented crepe smeared with spicy red garlic chutney and stuffed with spiced mashed potato.',
        price: 179,
        rating: 4.9,
        reviews: 520,
        prepTime: '15-20 min',
        badge: 'Bestseller',
        isVeg: true,
        category: 'South Indian',
        categorySlug: 'south-indian',
        image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'sth-2',
        name: 'Ghee Roast Paper Dosa',
        description: 'Extra large paper-thin golden dosa roasted in pure desi cow ghee, served with 3 varieties of chutneys.',
        price: 199,
        rating: 4.8,
        reviews: 310,
        prepTime: '15-20 min',
        badge: 'Pure Ghee',
        isVeg: true,
        category: 'South Indian',
        categorySlug: 'south-indian',
        image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'sth-3',
        name: 'Steamed Idli & Medu Vada Combo',
        description: 'Two fluffy melt-in-mouth rice cakes and one crispy lentil donut, served dipped in piping hot sambar.',
        price: 139,
        rating: 4.9,
        reviews: 430,
        prepTime: '10-15 min',
        badge: 'Healthy Breakfast',
        isVeg: true,
        category: 'South Indian',
        categorySlug: 'south-indian',
        image: 'https://images.unsplash.com/photo-1787024231387-edccb8c44700?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'sth-4',
        name: 'Cheese Chilli Burst Dosa',
        description: 'Golden dosa loaded with molten mozzarella cheese, finely chopped green chillies, onions, and coriander.',
        price: 229,
        rating: 4.7,
        reviews: 215,
        prepTime: '15-20 min',
        badge: 'Cheesy Twist',
        isVeg: true,
        category: 'South Indian',
        categorySlug: 'south-indian',
        image: 'https://images.unsplash.com/photo-1741376509166-cbd74b608f5a?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'sth-5',
        name: 'Podi Thatte Idli with Ghee',
        description: 'Large saucer-shaped soft idli drenched in aromatic gun powder (podi) and hot melted clarified butter.',
        price: 149,
        rating: 4.9,
        reviews: 290,
        prepTime: '10-15 min',
        badge: 'Signature',
        isVeg: true,
        category: 'South Indian',
        categorySlug: 'south-indian',
        image: 'https://images.unsplash.com/photo-1741376509187-0b683c764294?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'sth-6',
        name: 'Malabar Parotta with Veg Kurma (2 pcs)',
        description: 'Flaky multi-layered Kerala parottas paired with rich coconut vegetable kurma gravy.',
        price: 189,
        rating: 4.8,
        reviews: 240,
        prepTime: '15-20 min',
        badge: 'Kerala Special',
        isVeg: true,
        category: 'South Indian',
        categorySlug: 'south-indian',
        image: 'https://www.themealdb.com/images/media/meals/sstssx1487349585.jpg'
      }
    ]
  },
  desserts: {
    name: 'Desserts & Sweets',
    icon: '🍰',
    slug: 'desserts',
    tagline: 'Decadent cakes, artisan ice creams & sweet delicacies',
    description: 'Irresistible sweet treats handcrafted by pastry chefs with rich Belgian chocolate, berries, and velvety creams.',
    items: [
      {
        id: 'des-1',
        name: 'Molten Chocolate Lava Cake',
        description: 'Warm dark chocolate sponge cake with an oozing Belgian fudge center, served with vanilla bean gelato.',
        price: 229,
        rating: 4.9,
        reviews: 440,
        prepTime: '15-20 min',
        badge: 'Bestseller',
        isVeg: true,
        category: 'Desserts & Sweets',
        categorySlug: 'desserts',
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'des-2',
        name: 'Classic New York Cheesecake',
        description: 'Silky smooth baked cream cheese filling on a buttery graham cracker crust with strawberry compote.',
        price: 249,
        rating: 4.8,
        reviews: 310,
        prepTime: '10-15 min',
        badge: 'Popular',
        isVeg: true,
        category: 'Desserts & Sweets',
        categorySlug: 'desserts',
        image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'des-3',
        name: 'Royal Gulab Jamun with Rabri (2 pcs)',
        description: 'Hot soft khoya gulab jamuns immersed in cardamom sugar syrup, topped with thick chilled saffron rabri.',
        price: 169,
        rating: 4.9,
        reviews: 480,
        prepTime: '5-10 min',
        badge: 'Traditional Hit',
        isVeg: true,
        category: 'Desserts & Sweets',
        categorySlug: 'desserts',
        image: 'https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'des-4',
        name: 'Rich Rasmalai Cake Slice',
        description: 'Fusion vanilla sponge soaked in saffron cardamom milk, layered with soft rasmalai chunks and pistachios.',
        price: 199,
        rating: 4.9,
        reviews: 320,
        prepTime: '5-10 min',
        badge: 'Fusion Special',
        isVeg: true,
        category: 'Desserts & Sweets',
        categorySlug: 'desserts',
        image: 'https://www.themealdb.com/images/media/meals/y2irzl1585563479.jpg'
      },
      {
        id: 'des-5',
        name: 'Artisan Tiramisu Classico',
        description: 'Espresso-soaked ladyfingers layered with whipped mascarpone cream and dusted with Dutch cocoa.',
        price: 239,
        rating: 4.9,
        reviews: 280,
        prepTime: '10-15 min',
        badge: "Chef's Special",
        isVeg: true,
        category: 'Desserts & Sweets',
        categorySlug: 'desserts',
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'des-6',
        name: 'Gourmet Gelato Trio (3 Scoops)',
        description: 'Three scoops of authentic Italian gelato: Madagascar Vanilla, Belgian Chocolate, and Sicilian Pistachio.',
        price: 189,
        rating: 4.7,
        reviews: 195,
        prepTime: '5-10 min',
        badge: 'Refreshing',
        isVeg: true,
        category: 'Desserts & Sweets',
        categorySlug: 'desserts',
        image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'des-7',
        name: 'Fresh Berry Pavlova',
        description: 'Crisp meringue nest with a marshmallow soft center topped with whipped cream and fresh wild berries.',
        price: 219,
        rating: 4.8,
        reviews: 150,
        prepTime: '10-15 min',
        badge: 'Light & Sweet',
        isVeg: true,
        category: 'Desserts & Sweets',
        categorySlug: 'desserts',
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'des-8',
        name: 'Warm Cinnamon Churros with Nutella Dip',
        description: 'Crispy fried churro loops dusted with cinnamon sugar, served with warm Nutella and dulce de leche dipping cups.',
        price: 179,
        rating: 4.9,
        reviews: 320,
        prepTime: '10-15 min',
        badge: 'Favorite',
        isVeg: true,
        category: 'Desserts & Sweets',
        categorySlug: 'desserts',
        image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'des-9',
        name: 'Warm Belgian Fudge Brownie',
        description: 'Gooey dark chocolate walnut brownie served warm with rich chocolate sauce drizzle.',
        price: 99,
        rating: 4.9,
        reviews: 370,
        prepTime: '10 min',
        badge: 'Under ₹99 • Midnight Sweet',
        isVeg: true,
        category: 'Desserts & Sweets',
        categorySlug: 'desserts',
        restaurant: 'Mithai & Sweet Treat Cafe',
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  dessert: {
    // Alias for desserts
    get name() { return CATEGORY_DATA.desserts.name; },
    get icon() { return CATEGORY_DATA.desserts.icon; },
    get slug() { return 'desserts'; },
    get tagline() { return CATEGORY_DATA.desserts.tagline; },
    get description() { return CATEGORY_DATA.desserts.description; },
    get items() { return CATEGORY_DATA.desserts.items; }
  },
  drinks: {
    name: 'Drinks & Shakes',
    icon: '🥤',
    slug: 'drinks',
    tagline: 'Chilled smoothies, thick milkshakes & refreshing mocktails',
    description: 'Fresh pressed fruit blends, artisanal iced coffees, teas, and sparkling botanical refreshers to quench your thirst.',
    items: [
      {
        id: 'drk-1',
        name: 'Alphonso Mango Thick Shake',
        description: 'Real Ratnagiri Alphonso mango pulp blended with rich vanilla ice cream, topped with chopped pistachios.',
        price: 169,
        rating: 4.9,
        reviews: 380,
        prepTime: '5-10 min',
        badge: 'Bestseller',
        isVeg: true,
        category: 'Drinks & Shakes',
        categorySlug: 'drinks',
        image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'drk-2',
        name: 'Iced Salted Caramel Cold Coffee',
        description: 'Double shot espresso over chilled milk with rich caramel swirl, crushed ice, and whipped cold foam.',
        price: 169,
        rating: 4.8,
        reviews: 350,
        prepTime: '5-10 min',
        badge: 'Popular',
        isVeg: true,
        category: 'Drinks & Shakes',
        categorySlug: 'drinks',
        image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'drk-3',
        name: 'Fresh Mint Lime Mojito',
        description: 'Muddled fresh garden mint leaves, zesty lemon juice, raw cane sugar, and sparkling club soda over crushed ice.',
        price: 129,
        rating: 4.7,
        reviews: 190,
        prepTime: '5-10 min',
        badge: 'Refreshing',
        isVeg: true,
        category: 'Drinks & Shakes',
        categorySlug: 'drinks',
        image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'drk-4',
        name: 'Belgian Dark Chocolate Overload Shake',
        description: 'Thick creamy shake made with 70% dark Belgian chocolate, brownie crumbs, and chocolate drizzle.',
        price: 199,
        rating: 4.9,
        reviews: 420,
        prepTime: '5-10 min',
        badge: "Chef's Special",
        isVeg: true,
        category: 'Drinks & Shakes',
        categorySlug: 'drinks',
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'drk-5',
        name: 'Cold Brew Nitro Coffee',
        description: 'Steeped for 20 hours with single-origin beans, nitrogen-infused for an ultra-creamy velvety cascade.',
        price: 159,
        rating: 4.8,
        reviews: 160,
        prepTime: '5 min',
        badge: 'Energy Boost',
        isVeg: true,
        category: 'Drinks & Shakes',
        categorySlug: 'drinks',
        image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'drk-6',
        name: 'Blue Ocean Curacao Cooler',
        description: 'Sparkling lemonade infused with citrus blue curacao syrup, crushed ice, and mint sprigs.',
        price: 139,
        rating: 4.7,
        reviews: 140,
        prepTime: '5-10 min',
        badge: 'Cooler',
        isVeg: true,
        category: 'Drinks & Shakes',
        categorySlug: 'drinks',
        image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'drk-7',
        name: 'Royal Kesar Badam Milk (Chilled)',
        description: 'Traditional slow-cooked milk infused with pure Kashmiri saffron strands, crushed almonds, and cardamom.',
        price: 149,
        rating: 4.9,
        reviews: 260,
        prepTime: '5 min',
        badge: 'Traditional',
        isVeg: true,
        category: 'Drinks & Shakes',
        categorySlug: 'drinks',
        image: 'https://www.themealdb.com/images/media/meals/pjbaq11784731571.jpg'
      },
      {
        id: 'drk-8',
        name: 'Wild Berry Bliss Milkshake',
        description: 'Real strawberries, blueberries, and blackberries blended with creamy vanilla ice cream.',
        price: 189,
        rating: 4.8,
        reviews: 210,
        prepTime: '5-10 min',
        badge: 'Berry Special',
        isVeg: true,
        category: 'Drinks & Shakes',
        categorySlug: 'drinks',
        image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'drk-9',
        name: 'Adrak Masala Cutting Chai (2 Cups)',
        description: 'Freshly brewed ginger & cardamom Indian masala milk tea delivered piping hot in a spill-proof flask.',
        price: 79,
        rating: 4.9,
        reviews: 540,
        prepTime: '10 min',
        badge: 'Under ₹99 • Hot Brew',
        isVeg: true,
        category: 'Drinks & Shakes',
        categorySlug: 'drinks',
        restaurant: 'Chai Point & Street Bites',
        image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  snacks: {
    name: 'Snacks & Chaat',
    icon: '🍟',
    slug: 'snacks',
    tagline: 'Crispy street bites, loaded fries, samosas & quick munchies',
    description: 'Crispy evening & midnight snacks from loaded peri-peri fries to piping hot samosas, Maggi bowls & pav bhaji.',
    items: [
      {
        id: 'snk-1',
        name: 'Peri Peri Loaded Masala Fries',
        description: 'Crispy golden French fries tossed in fiery peri-peri seasoning with warm nacho cheese drizzle.',
        price: 89,
        rating: 4.8,
        reviews: 410,
        prepTime: '10-15 min',
        badge: 'Under ₹99 • Midnight Hit',
        isVeg: true,
        category: 'Snacks & Chaat',
        categorySlug: 'snacks',
        restaurant: 'Bombay Chaat & Midnight Bites',
        image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'snk-2',
        name: 'Punjabi Aloo Samosa Duo (2 pcs)',
        description: 'Flaky golden pastry triangles stuffed with spiced mashed potatoes & peas, served with mint and tamarind dips.',
        price: 69,
        rating: 4.9,
        reviews: 530,
        prepTime: '10 min',
        badge: 'Under ₹99 • Best Value',
        isVeg: true,
        category: 'Snacks & Chaat',
        categorySlug: 'snacks',
        restaurant: 'Chai Point & Street Bites',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'snk-3',
        name: 'Classic Masala Maggi & Cheese Bowl',
        description: 'Steaming hot street-style masala noodles cooked with garden peas, sweet corn, butter, and melted cheddar.',
        price: 99,
        rating: 4.9,
        reviews: 620,
        prepTime: '10-12 min',
        badge: 'Midnight Favorite',
        isVeg: true,
        category: 'Snacks & Chaat',
        categorySlug: 'snacks',
        restaurant: 'Bombay Chaat & Midnight Bites',
        image: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'snk-4',
        name: 'Mumbai Pav Bhaji Street Box',
        description: 'Rich butter-simmered mixed vegetable mash topped with coriander & onions, served with 2 toasted Amul butter pavs.',
        price: 149,
        rating: 4.9,
        reviews: 380,
        prepTime: '15 min',
        badge: 'Under ₹149 • Popular',
        isVeg: true,
        category: 'Snacks & Chaat',
        categorySlug: 'snacks',
        restaurant: 'Bombay Chaat & Midnight Bites',
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'snk-5',
        name: 'Crispy Chicken Popcorn Bites',
        description: 'Crunchy bite-sized spiced chicken fillets fried golden and paired with smoky chipotle garlic mayo.',
        price: 139,
        rating: 4.8,
        reviews: 340,
        prepTime: '12-15 min',
        badge: 'Under ₹149 • Midnight',
        isVeg: false,
        category: 'Snacks & Chaat',
        categorySlug: 'snacks',
        restaurant: 'The Burger Club',
        image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'snk-6',
        name: 'Cheesy Garlic Breadsticks (4 pcs)',
        description: 'Warm oven-baked garlic butter breadsticks loaded with stretchy mozzarella & oregano seasoning.',
        price: 129,
        rating: 4.8,
        reviews: 295,
        prepTime: '12-15 min',
        badge: 'Under ₹149 • Cheesy',
        isVeg: true,
        category: 'Snacks & Chaat',
        categorySlug: 'snacks',
        restaurant: 'Pizza Paradiso & Bakery',
        image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'snk-7',
        name: 'Bombay Vada Pav Duo (2 pcs)',
        description: 'Spiced potato fritters tucked in soft pav buns with dry garlic peanut chutney and fried green chillies.',
        price: 79,
        rating: 4.8,
        reviews: 470,
        prepTime: '10 min',
        badge: 'Under ₹99 • Street Hit',
        isVeg: true,
        category: 'Snacks & Chaat',
        categorySlug: 'snacks',
        restaurant: 'Chai Point & Street Bites',
        image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'snk-8',
        name: 'Fiery Chicken Wings (4 pcs)',
        description: 'Juicy glazed hot chicken wings tossed in smoky garlic pepper sauce for late-night snacking.',
        price: 189,
        rating: 4.9,
        reviews: 355,
        prepTime: '15-20 min',
        badge: 'Under ₹199 • Midnight',
        isVeg: false,
        category: 'Snacks & Chaat',
        categorySlug: 'snacks',
        restaurant: 'Bombay Chaat & Midnight Bites',
        image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  arabian: {
    name: 'Arabian & Grill',
    icon: '🥙',
    slug: 'arabian',
    tagline: 'Charcoal Al-Faham, juicy shawarmas, smoky Mandi & Kunafa',
    description: 'Authentic Middle Eastern & Arabian delights featuring rotisserie shawarmas, charcoal-grilled Al-Faham, saffron Mandi, hummus mezze & warm Kunafa.',
    items: [
      {
        id: 'arb-1',
        name: 'Classic Lebanese Chicken Shawarma',
        description: 'Slow-roasted rotisserie chicken shaved thin, wrapped in warm kuboos with creamy garlic toum & pickled turnips.',
        price: 149,
        rating: 4.9,
        reviews: 680,
        prepTime: '12-15 min',
        badge: 'Under ₹149 • Bestseller',
        isVeg: false,
        category: 'Arabian & Grill',
        categorySlug: 'arabian',
        restaurant: 'Al-Baik Arabian & Mandi House',
        image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'arb-2',
        name: 'Arabian Al-Faham Charcoal Chicken',
        description: 'Charcoal-grilled half chicken marinated in Arabic seven-spice blend, served with kuboos bread & garlic mayo.',
        price: 329,
        rating: 4.9,
        reviews: 430,
        prepTime: '20-25 min',
        badge: 'Signature Grill',
        isVeg: false,
        category: 'Arabian & Grill',
        categorySlug: 'arabian',
        restaurant: 'Al-Baik Arabian & Mandi House',
        image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'arb-3',
        name: 'Royal Arabian Chicken Mandi',
        description: 'Smoky Yemeni-style saffron long-grain basmati rice topped with tender spiced Mandi chicken & tomato salsa.',
        price: 299,
        rating: 4.9,
        reviews: 510,
        prepTime: '20-30 min',
        badge: 'Crowd Favorite',
        isVeg: false,
        category: 'Arabian & Grill',
        categorySlug: 'arabian',
        restaurant: 'Al-Baik Arabian & Mandi House',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'arb-4',
        name: 'Hummus, Falafel & Pita Mezze Box',
        description: 'Velvety chickpea tahini hummus with olive oil drizzle, 4 crispy herb falafels, salad & warm pita wedges.',
        price: 189,
        rating: 4.8,
        reviews: 245,
        prepTime: '15 min',
        badge: 'Under ₹199 • Veg Mezze',
        isVeg: true,
        category: 'Arabian & Grill',
        categorySlug: 'arabian',
        restaurant: 'Al-Baik Arabian & Mandi House',
        image: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'arb-5',
        name: 'Crispy Falafel Kuboos Pocket',
        description: 'Fresh chickpea falafel balls tucked into soft Arabian pita with tahini sauce, lettuce, and pickles.',
        price: 129,
        rating: 4.7,
        reviews: 210,
        prepTime: '10-15 min',
        badge: 'Under ₹149 • Veg Shawarma',
        isVeg: true,
        category: 'Arabian & Grill',
        categorySlug: 'arabian',
        restaurant: 'Al-Baik Arabian & Mandi House',
        image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'arb-6',
        name: 'Peri Peri Rumali Chicken Shawarma',
        description: 'Extra-large rumali roti stuffed with fiery peri-peri grilled chicken shawarma, fries & garlic toum.',
        price: 179,
        rating: 4.9,
        reviews: 390,
        prepTime: '12-18 min',
        badge: 'Under ₹199 • Midnight Hit',
        isVeg: false,
        category: 'Arabian & Grill',
        categorySlug: 'arabian',
        restaurant: 'Al-Baik Arabian & Mandi House',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'arb-7',
        name: 'Smoky Shish Tawook Kebab Platter',
        description: 'Yogurt & paprika marinated grilled chicken skewers served with saffron rice, grilled tomatoes & garlic dip.',
        price: 279,
        rating: 4.8,
        reviews: 195,
        prepTime: '20-25 min',
        badge: 'Chef Special',
        isVeg: false,
        category: 'Arabian & Grill',
        categorySlug: 'arabian',
        restaurant: 'Al-Baik Arabian & Mandi House',
        image: 'https://www.themealdb.com/images/media/meals/kcv6hj1598733479.jpg'
      },
      {
        id: 'arb-8',
        name: 'Warm Cheese Kunafa Dessert',
        description: 'Crisp golden kataifi pastry filled with gooey Akkawi cheese, soaked in rosewater syrup & crushed pistachios.',
        price: 199,
        rating: 4.9,
        reviews: 310,
        prepTime: '15 min',
        badge: 'Under ₹199 • Arabic Sweet',
        isVeg: true,
        category: 'Arabian & Grill',
        categorySlug: 'arabian',
        restaurant: 'Al-Baik Arabian & Mandi House',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80'
      }
    ]
  }
};

export const RESTAURANTS_DATA = [
  {
    id: 1,
    name: 'Punjab Grill & Dhaba',
    cuisine: 'North Indian • Mughlai • Tandoor',
    rating: 4.9,
    deliveryTime: '25-35 min',
    priceForTwo: '₹500 for two',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 2,
    name: 'Bawarchi Biryani House',
    cuisine: 'Hyderabadi • Biryani • Kebabs',
    rating: 4.8,
    deliveryTime: '30-40 min',
    priceForTwo: '₹450 for two',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 3,
    name: 'Pizza Paradiso & Bakery',
    cuisine: 'Italian • Gourmet Pizza • Pasta',
    rating: 4.7,
    deliveryTime: '20-30 min',
    priceForTwo: '₹400 for two',
    image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 4,
    name: 'The Burger Club',
    cuisine: 'Burgers • Fast Food • Shakes',
    rating: 4.8,
    deliveryTime: '15-25 min',
    priceForTwo: '₹350 for two',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 5,
    name: 'Dragon Wok Kitchen',
    cuisine: 'Chinese • Dim Sums • Noodles',
    rating: 4.6,
    deliveryTime: '25-35 min',
    priceForTwo: '₹400 for two',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 6,
    name: 'Mithai & Sweet Treat Cafe',
    cuisine: 'Desserts • Traditional Sweets • Beverages',
    rating: 4.9,
    deliveryTime: '15-20 min',
    priceForTwo: '₹250 for two',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 7,
    name: 'Dosa Corner & South Express',
    cuisine: 'South Indian • Filter Coffee • Tiffin',
    rating: 4.8,
    deliveryTime: '20-30 min',
    priceForTwo: '₹300 for two',
    image: 'https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 8,
    name: 'Tokyo Sushi & Asian Bar',
    cuisine: 'Japanese • Sushi • Ramen',
    rating: 4.9,
    deliveryTime: '30-40 min',
    priceForTwo: '₹700 for two',
    image: 'https://images.unsplash.com/photo-1579027989536-b7b1f875659b?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 9,
    name: 'Chai Point & Street Bites',
    cuisine: 'Street Food • Chai • Snacks',
    rating: 4.7,
    deliveryTime: '15-20 min',
    priceForTwo: '₹200 for two',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 10,
    name: 'Al-Baik Arabian & Mandi House',
    cuisine: 'Arabian • Shawarma • Al-Faham • Mandi',
    rating: 4.9,
    deliveryTime: '20-30 min',
    priceForTwo: '₹450 for two',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 11,
    name: 'Bombay Chaat & Midnight Bites',
    cuisine: 'Snacks • Loaded Fries • Late Night',
    rating: 4.8,
    deliveryTime: '15-25 min',
    priceForTwo: '₹250 for two',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=80'
  }
];

// Helper to get all food items in a flat array
export const getAllFoodItems = () => {
  const items = [];
  const seenIds = new Set();
  
  Object.keys(CATEGORY_DATA).forEach((catKey) => {
    const cat = CATEGORY_DATA[catKey];
    if (cat.items && Array.isArray(cat.items)) {
      cat.items.forEach((item) => {
        if (!seenIds.has(item.id)) {
          seenIds.add(item.id);
          items.push({
            ...item,
            category: item.category || cat.name,
            categorySlug: item.categorySlug || catKey,
          });
        }
      });
    }
  });
  
  return items;
};

// Helper to construct fallback data for any category
export const getFallbackCategory = (slug) => {
  const cleanSlug = slug ? slug.toLowerCase().trim() : 'food';
  
  if (cleanSlug === 'all' || cleanSlug === 'search' || cleanSlug === 'menu') {
    return {
      name: 'All Dishes',
      icon: '🍽️',
      tagline: 'Explore our complete mouthwatering menu',
      description: 'Discover all delicious pizzas, burgers, biryanis, authentic curries, rolls, and desserts crafted for you.',
      items: getAllFoodItems(),
    };
  }

  if (CATEGORY_DATA[cleanSlug]) {
    return CATEGORY_DATA[cleanSlug];
  }
  
  // Format slug to readable Title
  const formattedName = cleanSlug.charAt(0).toUpperCase() + cleanSlug.slice(1);
  return {
    name: formattedName,
    icon: '🍽️',
    tagline: `Fresh & Delicious ${formattedName} selections`,
    description: `Discover top-rated ${formattedName} dishes curated by our culinary experts, prepared with the finest ingredients and delivered hot.`,
    items: [
      {
        id: `${cleanSlug}-1`,
        name: `Special ${formattedName} Platter`,
        description: `Our chef's signature ${formattedName} recipe crafted with seasonal ingredients and traditional spices.`,
        price: 299,
        rating: 4.8,
        reviews: 120,
        prepTime: '20-25 min',
        badge: 'Chef Special',
        isVeg: true,
        category: formattedName,
        categorySlug: cleanSlug,
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: `${cleanSlug}-2`,
        name: `Classic ${formattedName} Delight`,
        description: `A crowd favorite with rich authentic flavors and satisfying portions.`,
        price: 249,
        rating: 4.7,
        reviews: 85,
        prepTime: '15-20 min',
        badge: 'Popular',
        isVeg: false,
        category: formattedName,
        categorySlug: cleanSlug,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80'
      }
    ]
  };
};

// Global Live Search query helper
export const searchFoodAndRestaurants = (term) => {
  if (!term || typeof term !== 'string' || term.trim() === '') {
    return { foods: [], categories: [], restaurants: [] };
  }

  const query = term.toLowerCase().trim();

  const allFoods = getAllFoodItems();
  const matchedFoods = allFoods.filter((food) =>
    food.name.toLowerCase().includes(query) ||
    (food.description && food.description.toLowerCase().includes(query)) ||
    (food.category && food.category.toLowerCase().includes(query))
  );

  const matchedCategories = Object.keys(CATEGORY_DATA)
    .map((key) => ({ slug: key, ...CATEGORY_DATA[key] }))
    .filter((cat) =>
      cat.name.toLowerCase().includes(query) ||
      cat.slug.toLowerCase().includes(query)
    );

  const matchedRestaurants = RESTAURANTS_DATA.filter((res) =>
    res.name.toLowerCase().includes(query) ||
    res.cuisine.toLowerCase().includes(query)
  );

  return {
    foods: matchedFoods.slice(0, 6),
    categories: matchedCategories.slice(0, 4),
    restaurants: matchedRestaurants.slice(0, 3),
    totalMatches: matchedFoods.length + matchedCategories.length + matchedRestaurants.length,
  };
};

// Closing-Hour Surplus Food Offers across multiple hotels/restaurants to reduce food waste
export const CLOSING_OFFERS_DATA = [
  {
    id: 'offer-1',
    name: 'Hyderabadi Dum Biryani Surplus Box',
    description: 'Fresh evening batch aromatic saffron chicken biryani packed before kitchen closing to prevent food waste.',
    price: 169,
    originalPrice: 379,
    discountPercent: 55,
    closingTime: '11:00 PM',
    minutesLeft: 38,
    portionsLeft: 4,
    wasteSavedKg: 0.65,
    rating: 4.9,
    reviews: 142,
    prepTime: '10-15 min',
    badge: '55% OFF • Save Food',
    isVeg: false,
    category: 'Biryani & Indian',
    categorySlug: 'indian',
    restaurantId: 2,
    restaurant: 'Bawarchi Biryani House',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'offer-2',
    name: 'Dal Makhani & Garlic Naan Closing Combo',
    description: 'Slow-cooked black lentils & 2 fresh tandoori naans offered at half price during our end-of-day zero-waste hour.',
    price: 135,
    originalPrice: 269,
    discountPercent: 50,
    closingTime: '10:45 PM',
    minutesLeft: 25,
    portionsLeft: 3,
    wasteSavedKg: 0.55,
    rating: 4.8,
    reviews: 98,
    prepTime: '10-15 min',
    badge: '50% OFF • Zero Waste',
    isVeg: true,
    category: 'Biryani & Indian',
    categorySlug: 'indian',
    restaurantId: 1,
    restaurant: 'Punjab Grill & Dhaba',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'offer-3',
    name: 'Margherita & Paneer Pizza Rescue Deal',
    description: 'Fresh stone-baked artisan pizza dough & toppings prepared for evening service—available before oven shutoff.',
    price: 159,
    originalPrice: 359,
    discountPercent: 56,
    closingTime: '11:15 PM',
    minutesLeft: 52,
    portionsLeft: 2,
    wasteSavedKg: 0.6,
    rating: 4.9,
    reviews: 115,
    prepTime: '12-18 min',
    badge: '56% OFF • Closing Soon',
    isVeg: true,
    category: 'Pizza',
    categorySlug: 'pizza',
    restaurantId: 3,
    restaurant: 'Pizza Paradiso & Bakery',
    image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'offer-4',
    name: 'Double Pepperoni Late-Night Surplus',
    description: 'Hot whole-milk mozzarella & crispy pepperoni slice box rescued from nightly bakery closing.',
    price: 195,
    originalPrice: 389,
    discountPercent: 50,
    closingTime: '11:15 PM',
    minutesLeft: 52,
    portionsLeft: 5,
    wasteSavedKg: 0.55,
    rating: 4.8,
    reviews: 87,
    prepTime: '12-18 min',
    badge: '50% OFF • Save Food',
    isVeg: false,
    category: 'Pizza',
    categorySlug: 'pizza',
    restaurantId: 3,
    restaurant: 'Pizza Paradiso & Bakery',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'offer-5',
    name: 'Classic Smash Burger Closing Saver',
    description: 'Freshly seared brioche cheeseburger bundle offered at closing discount to keep kitchen waste at zero.',
    price: 129,
    originalPrice: 249,
    discountPercent: 48,
    closingTime: '11:30 PM',
    minutesLeft: 65,
    portionsLeft: 4,
    wasteSavedKg: 0.4,
    rating: 4.8,
    reviews: 134,
    prepTime: '10-15 min',
    badge: '48% OFF • Night Deal',
    isVeg: false,
    category: 'Burger',
    categorySlug: 'burger',
    restaurantId: 4,
    restaurant: 'The Burger Club',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'offer-6',
    name: 'Veg Hakka Noodles & Manchurian Box',
    description: 'Wok-tossed Indo-Chinese dinner box packed fresh before kitchen closing at nearly 55% off.',
    price: 119,
    originalPrice: 269,
    discountPercent: 56,
    closingTime: '10:40 PM',
    minutesLeft: 22,
    portionsLeft: 2,
    wasteSavedKg: 0.5,
    rating: 4.8,
    reviews: 109,
    prepTime: '10-15 min',
    badge: '56% OFF • Hurry',
    isVeg: true,
    category: 'Chinese & Asian',
    categorySlug: 'chinese',
    restaurantId: 5,
    restaurant: 'Dragon Wok Kitchen',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'offer-7',
    name: 'Artisan Tiramisu & Gelato Surplus Pack',
    description: 'Freshly chilled patisserie tiramisu and dessert portions saved from end-of-day display.',
    price: 99,
    originalPrice: 239,
    discountPercent: 59,
    closingTime: '10:30 PM',
    minutesLeft: 18,
    portionsLeft: 3,
    wasteSavedKg: 0.35,
    rating: 4.9,
    reviews: 164,
    prepTime: '5-10 min',
    badge: '59% OFF • Last Batch',
    isVeg: true,
    category: 'Desserts & Sweets',
    categorySlug: 'desserts',
    restaurantId: 6,
    restaurant: 'Mithai & Sweet Treat Cafe',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'offer-8',
    name: 'Mysore Masala Dosa & Vada Rescue Meal',
    description: 'Last-hour fermented dosa batter & hot sambar combo from our South Indian counter before closing.',
    price: 89,
    originalPrice: 179,
    discountPercent: 50,
    closingTime: '10:50 PM',
    minutesLeft: 30,
    portionsLeft: 6,
    wasteSavedKg: 0.45,
    rating: 4.9,
    reviews: 122,
    prepTime: '10-15 min',
    badge: '50% OFF • Save Food',
    isVeg: true,
    category: 'South Indian',
    categorySlug: 'south-indian',
    restaurantId: 7,
    restaurant: 'Dosa Corner & South Express',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'offer-9',
    name: 'Tandoori Chicken Half Platter Closing Offer',
    description: 'Chargrilled evening tandoor batch offered at a steep closing discount to eliminate leftover food waste.',
    price: 225,
    originalPrice: 499,
    discountPercent: 55,
    closingTime: '10:45 PM',
    minutesLeft: 25,
    portionsLeft: 2,
    wasteSavedKg: 0.75,
    rating: 4.9,
    reviews: 89,
    prepTime: '15-20 min',
    badge: '55% OFF • Zero Waste',
    isVeg: false,
    category: 'Biryani & Indian',
    categorySlug: 'indian',
    restaurantId: 1,
    restaurant: 'Punjab Grill & Dhaba',
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'offer-10',
    name: 'Steamed Dim Sum Platter Closing Special',
    description: 'Handcrafted Asian dumplings from our evening steamer batch at 52% off before kitchen close.',
    price: 165,
    originalPrice: 349,
    discountPercent: 53,
    closingTime: '11:05 PM',
    minutesLeft: 45,
    portionsLeft: 4,
    wasteSavedKg: 0.45,
    rating: 4.8,
    reviews: 76,
    prepTime: '10-15 min',
    badge: '53% OFF • Fresh Save',
    isVeg: false,
    category: 'Chinese & Asian',
    categorySlug: 'chinese',
    restaurantId: 8,
    restaurant: 'Tokyo Sushi & Asian Bar',
    image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=600&q=80',
  },
];

export const getClosingOfferHotels = () => {
  const seen = new Set();
  const hotels = [];
  CLOSING_OFFERS_DATA.forEach((offer) => {
    if (!seen.has(offer.restaurant)) {
      seen.add(offer.restaurant);
      hotels.push(offer.restaurant);
    }
  });
  return hotels;
};

// Budget foods selector helper (Under ₹99, ₹149, ₹199)
export const getBudgetFoods = (maxPrice = 199) => {
  return getAllFoodItems()
    .filter((item) => typeof item.price === 'number' && item.price <= maxPrice)
    .sort((a, b) => a.price - b.price || b.rating - a.rating);
};

// Curated Midnight Cravings (11 PM - 3 AM Late-Night Collection)
export const MIDNIGHT_CRAVINGS_CONFIG = [
  { id: 'arb-1', tag: 'Shawarma & Burgers', lateNightNote: 'Fresh off the vertical rotisserie till 3 AM' },
  { id: 'arb-6', tag: 'Shawarma & Burgers', lateNightNote: 'Extra-stuffed spicy rumali wrap' },
  { id: 'snk-1', tag: 'Snacks & Fries', lateNightNote: 'Crispy peri-peri cheese fries' },
  { id: 'snk-3', tag: 'Snacks & Fries', lateNightNote: 'Hot midnight comfort noodle bowl' },
  { id: 'snk-8', tag: 'Savory & Spicy', lateNightNote: 'Glazed wings for binge-watch nights' },
  { id: 'snk-6', tag: 'Snacks & Fries', lateNightNote: 'Cheesy pull-apart garlic sticks' },
  { id: 'brg-1', tag: 'Shawarma & Burgers', lateNightNote: 'Double smashed patty & molten cheddar' },
  { id: 'ind-3', tag: 'Savory & Spicy', lateNightNote: 'Piping hot saffron dum biryani' },
  { id: 'piz-2', tag: 'Savory & Spicy', lateNightNote: 'Oven-fresh pepperoni night slice' },
  { id: 'des-9', tag: 'Sweet & Coffee', lateNightNote: 'Warm gooey fudge brownie fix' },
  { id: 'arb-8', tag: 'Sweet & Coffee', lateNightNote: 'Hot cheese kunafa drenched in syrup' },
  { id: 'drk-2', tag: 'Sweet & Coffee', lateNightNote: 'Chilled double-espresso caramel boost' },
];

export const getMidnightCravings = () => {
  const allItems = getAllFoodItems();
  const byId = new Map(allItems.map((i) => [i.id, i]));
  return MIDNIGHT_CRAVINGS_CONFIG.map((cfg) => {
    const item = byId.get(cfg.id);
    if (!item) return null;
    return {
      ...item,
      midnightTag: cfg.tag,
      lateNightNote: cfg.lateNightNote,
    };
  }).filter(Boolean);
};
