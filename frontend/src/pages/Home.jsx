import React from 'react';
import HeroSection from '../components/HeroSection';
import CategoryList from '../components/CategoryList';
import PopularRestaurants from '../components/PopularRestaurants';

const Home = () => {
  return (
    <>
      <HeroSection />
      <CategoryList />
      <PopularRestaurants />
    </>
  );
};

export default Home;
