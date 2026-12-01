import React from 'react';
import HeroSection from '../components/HeroSection';
import CategoryList from '../components/CategoryList';
import BudgetFoods from '../components/BudgetFoods';
import ClosingOffers from '../components/ClosingOffers';
import MidnightCravings from '../components/MidnightCravings';
import PopularRestaurants from '../components/PopularRestaurants';
import CustomerFeedback from '../components/CustomerFeedback';

const Home = () => {
  return (
    <>
      <HeroSection />
      <CategoryList />
      <BudgetFoods />
      <ClosingOffers />
      <MidnightCravings />
      <PopularRestaurants />
      <CustomerFeedback />
    </>
  );
};

export default Home;
