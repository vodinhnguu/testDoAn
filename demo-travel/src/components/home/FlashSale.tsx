import React, { useState, useEffect } from 'react';
import TourCard from '../tour/TourCard';
import { Tour } from '../../types';

const FlashSale = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 20,
    seconds: 30
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const flashTours: Tour[] = [
    {
      id: '123456789',
      title: 'Hà Nội - Lào Cai - SaPa 4N3Đ',
      image: 'https://picsum.photos/seed/sydney/800/600',
      price: 2590000,
      originalPrice: 13650000,
      discount: 30,
      rating: 4.8,
      reviewsCount: 5,
      duration: '4 Ngày 3 Đêm',
      startDate: '22/07/2024',
      remainingSlots: 10,
      location: 'SaPa',
      category: 'domestic',
      status: 'active',
      position: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '123456790',
      title: 'Tour 2024 Phú Quốc - Thiên Đường Đảo Ngọc (3N2Đ)',
      image: 'https://picsum.photos/seed/phuquoc/800/600',
      price: 2590000,
      originalPrice: 13650000,
      discount: 50,
      rating: 4.9,
      reviewsCount: 5,
      duration: '3 Ngày 2 Đêm',
      startDate: '22/07/2024',
      remainingSlots: 10,
      location: 'Phú Quốc',
      category: 'domestic',
      status: 'active',
      position: 2,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '123456791',
      title: 'Combo Đà Nẵng 2024: ĐÀ NẴNG - HỘI AN - BÀ NÀ HILL',
      image: 'https://picsum.photos/seed/danang/800/600',
      price: 2590000,
      originalPrice: 13650000,
      discount: 30,
      rating: 4.7,
      reviewsCount: 5,
      duration: '4 Ngày 3 Đêm',
      startDate: '22/07/2024',
      remainingSlots: 10,
      location: 'Đà Nẵng',
      category: 'domestic',
      status: 'active',
      position: 3,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];

  return (
    <section className="py-16 bg-primary">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Countdown Side */}
          <div className="text-white text-center lg:text-left shrink-0">
            <h2 className="text-3xl font-bold mb-2 uppercase tracking-wider">Ưu Đãi 2024</h2>
            <h3 className="text-5xl font-black mb-6 uppercase">Tour Giờ Chót</h3>
            <p className="opacity-80 mb-8 max-w-xs mx-auto lg:mx-0">
              Cơ hội cuối cùng để nhận ưu đãi cực khủng cho những chuyến đi sắp tới.
            </p>
            
            <div className="flex flex-col gap-4 items-center lg:items-start">
              <span className="text-lg font-bold uppercase">Kết thúc sau</span>
              <div className="flex gap-4">
                {[timeLeft.hours, timeLeft.minutes, timeLeft.seconds].map((unit, i) => (
                  <div key={i} className="bg-white text-primary w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-bold shadow-lg">
                    {unit.toString().padStart(2, '0')}
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <span className="text-xl opacity-80">GIẢM ĐẾN</span>
                <div className="text-4xl font-black text-secondary border-b-4 border-secondary inline-block ml-2">
                  990.000đ
                </div>
              </div>
            </div>
          </div>

          {/* Tours Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 flex-1">
            {flashTours.map(tour => (
              <TourCard key={tour.id} tour={tour} variant="flash-sale" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlashSale;
