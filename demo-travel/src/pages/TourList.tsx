import React from 'react';
import { useLocation } from 'react-router-dom';
import FilterSidebar from '../components/tour/FilterSidebar';
import TourCard from '../components/tour/TourCard';
import { Tour } from '../types';
import { ChevronRight, LayoutGrid, List, ArrowUpDown } from 'lucide-react';

const TourList = () => {
  const location = useLocation();
  const isDomestic = location.pathname.includes('trong-nuoc');
  const title = isDomestic ? 'Tour Trong Nước' : 'Tour Nước Ngoài';

  // Mock data
  const tours: Tour[] = Array(12).fill(null).map((_, i) => ({
    id: `T${i + 100}`,
    title: isDomestic 
      ? 'Hà Nội - Lào Cai - SaPa 4N3Đ' 
      : 'Combo Đà Nẵng 2024: ĐÀ NẴNG - HỘI AN - BÀ NÀ HILL',
    image: `https://picsum.photos/seed/tour-${i}/800/600`,
    price: 2590000,
    originalPrice: 13650000,
    discount: 30,
    rating: 4.8,
    reviewsCount: 5,
    duration: '4 Ngày 3 Đêm',
    startDate: '22/07/2024',
    remainingSlots: 10,
    location: isDomestic ? 'SaPa' : 'Đà Nẵng',
    category: isDomestic ? 'domestic' : 'international',
    status: 'active',
    position: i + 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }));

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Breadcrumb Banner */}
      <div className="relative h-48 md:h-64 flex items-center overflow-hidden">
        <img 
          src="https://picsum.photos/seed/banner-list/1920/400" 
          alt="Banner" 
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-primary/40 backdrop-blur-[2px]"></div>
        <div className="container relative z-10 text-white">
          <h1 className="text-4xl font-black uppercase mb-4">{title}</h1>
          <div className="flex items-center gap-2 text-sm font-medium opacity-90">
            <span>Trang Chủ</span>
            <ChevronRight size={16} />
            <span className="text-secondary">{title}</span>
          </div>
        </div>
      </div>

      <div className="container py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full lg:w-1/4">
            <FilterSidebar />
          </div>

          {/* Main Content */}
          <div className="w-full lg:w-3/4">
            {/* Toolbar */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-8 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex flex-col gap-1">
                <h2 className="text-2xl font-bold text-primary">{title}</h2>
                <p className="text-sm text-gray-500">Tất cả: <span className="font-bold text-gray-900">101 Tour</span></p>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
                  <ArrowUpDown size={16} />
                  <span>Sắp xếp:</span>
                  <select className="bg-transparent focus:outline-none font-bold text-gray-900">
                    <option>Giá tăng dần</option>
                    <option>Giá giảm dần</option>
                    <option>Khuyến mại hot</option>
                    <option>Xem nhiều nhất</option>
                  </select>
                </div>
                <div className="hidden sm:flex items-center gap-2 border-l pl-6">
                  <button className="p-2 bg-primary text-white rounded-lg"><LayoutGrid size={20} /></button>
                  <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg"><List size={20} /></button>
                </div>
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {tours.map(tour => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center gap-2">
              <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-primary hover:text-white transition-all">«</button>
              <button className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center font-bold">1</button>
              <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-primary hover:text-white transition-all">2</button>
              <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-primary hover:text-white transition-all">3</button>
              <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-primary hover:text-white transition-all">4</button>
              <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-primary hover:text-white transition-all">»</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourList;
