import React from 'react';
import HeroSection from '../components/HeroSection';
import CategoryList from '../components/CategoryList';
import ClosingOffers from '../components/ClosingOffers';
import PopularRestaurants from '../components/PopularRestaurants';
import CustomerFeedback from '../components/CustomerFeedback';

const Home = () => {
  return (
    <>
      <HeroSection />
      <CategoryList />
      <ClosingOffers />
      <PopularRestaurants />
      <CustomerFeedback />
    </>
  );
};

export default Home;
