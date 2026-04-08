import React from 'react';
import Hero from '../components/home/Hero';
import FlashSale from '../components/home/FlashSale';
import TourSection from '../components/home/TourSection';
import NewsSection from '../components/home/NewsSection';
import { useTourStore } from '../store/useTourStore';

const Home = () => {
  const { tours } = useTourStore();

  const domesticTours = tours.filter(tour => tour.category === 'domestic').slice(0, 4);
  const internationalTours = tours.filter(tour => tour.category === 'international').slice(0, 4);

  return (
    <main>
      <Hero />
      <FlashSale />
      
      <TourSection 
        title="Tour Trong Nước" 
        tours={domesticTours} 
        viewAllPath="/tour-trong-nuoc"
        bannerImage="https://picsum.photos/seed/banner-domestic/1200/400"
      />
      
      <TourSection 
        title="Tour Nước Ngoài" 
        tours={internationalTours} 
        viewAllPath="/tour-nuoc-ngoai"
        bannerImage="https://picsum.photos/seed/banner-intl/1200/400"
      />

      <NewsSection />
    </main>
  );
};

export default Home;
