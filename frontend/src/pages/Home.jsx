import React from 'react';
import HeroSection from '../components/HeroSection';
import CategoryList from '../components/CategoryList';
import PopularRestaurants from '../components/PopularRestaurants';
import CustomerFeedback from '../components/CustomerFeedback';

const Home = () => {
  return (
    <>
      <HeroSection />
      <CategoryList />
      <PopularRestaurants />
      <CustomerFeedback />
    </>
  );
};

export default Home;
