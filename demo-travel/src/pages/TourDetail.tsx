import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, MapPin, Calendar, Clock, User, Check, ChevronRight, Share2, Heart, Plus, Minus } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { Tour } from '../types';
import { cn } from '../lib/utils';

const TourDetail = () => {
  const { id } = useParams();
  const addItem = useCartStore((state) => state.addItem);
  
  const [quantities, setQuantities] = useState({
    adults: 1,
    children: 0,
    infants: 0
  });

  // Mock data for a single tour
  const tour: Tour = {
    id: id || 'T101',
    title: 'Tour Hà Nội - Ninh Bình - Hạ Long - Yên Tử - Sapa | 6N5Đ',
    image: 'https://picsum.photos/seed/detail-main/1200/800',
    price: 10000000,
    originalPrice: 13650000,
    discount: 30,
    rating: 4.9,
    reviewsCount: 128,
    duration: '6 Ngày 5 Đêm',
    startDate: '20/10/2024',
    remainingSlots: 10,
    location: 'Miền Bắc',
    category: 'domestic',
    status: 'active',
    position: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    description: 'Hành trình khám phá vẻ đẹp kỳ vĩ của miền Bắc Việt Nam, từ vịnh Hạ Long di sản thiên nhiên thế giới đến đỉnh Fansipan nóc nhà Đông Dương...',
    itinerary: [
      { day: 1, title: 'TP.HCM - THỦ ĐÔ HÀ NỘI', content: 'Sáng: HDV đón quý khách tại sân bay Tân Sơn Nhất làm thủ tục check-in cho đoàn đi Hà Nội. Đến sân bay Nội Bài, xe đón đoàn đưa về khách sạn nghỉ ngơi...' },
      { day: 2, title: 'HÀ NỘI - NINH BÌNH - HẠ LONG', content: 'Sáng: Sau bữa sáng, đoàn khởi hành đi Ninh Bình. Tham quan chùa Bái Đính, quần thể danh thắng Tràng An...' },
      { day: 3, title: 'HÀ NỘI - NINH BÌNH - HẠ LONG', content: 'Sáng: Sau bữa sáng, đoàn khởi hành đi Ninh Bình. Tham quan chùa Bái Đính, quần thể danh thắng Tràng An...' }
    ]
  };

  const handleQuantityChange = (type: keyof typeof quantities, delta: number) => {
    setQuantities(prev => ({
      ...prev,
      [type]: Math.max(0, prev[type] + delta)
    }));
  };

  const totalPrice = 
    quantities.adults * tour.price + 
    quantities.children * tour.price * 0.75 + 
    quantities.infants * tour.price * 0.25;

  const handleAddToCart = () => {
    addItem({
      ...tour,
      quantity: quantities,
      totalPrice
    });
    alert('Đã thêm vào giỏ hàng!');
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Breadcrumb Banner */}
      <div className="relative h-64 md:h-80 flex items-center overflow-hidden">
        <img 
          src="https://picsum.photos/seed/detail-banner/1920/600" 
          alt="Banner" 
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-primary/60 backdrop-blur-[2px]"></div>
        <div className="container relative z-10 text-white">
          <h1 className="text-3xl md:text-5xl font-black uppercase mb-4 max-w-4xl">{tour.title}</h1>
          <div className="flex items-center gap-2 text-sm font-medium opacity-90">
            <span>Trang Chủ</span>
            <ChevronRight size={16} />
            <span>Tour Trong Nước</span>
            <ChevronRight size={16} />
            <span className="text-secondary">{tour.title}</span>
          </div>
        </div>
      </div>

      <div className="container py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Content */}
          <div className="w-full lg:w-2/3 flex flex-col gap-8">
            {/* Main Image & Gallery */}
            <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100">
              <div className="aspect-video rounded-2xl overflow-hidden mb-4">
                <img src={tour.image} alt={tour.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="aspect-video rounded-xl overflow-hidden cursor-pointer hover:opacity-80 transition-all">
                    <img src={`https://picsum.photos/seed/thumb-${i}/400/300`} alt="Thumb" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
            </div>

            {/* Info Tabs/Sections */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
                <div className="w-2 h-8 bg-secondary rounded-full"></div>
                Thông Tin Tour
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">{tour.description}</p>
              
              <div className="aspect-video rounded-2xl overflow-hidden mb-8">
                 <img src="https://picsum.photos/seed/itinerary-img/800/600" alt="Itinerary" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>

              <button className="w-full py-4 border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-white transition-all">
                Xem tất cả
              </button>
            </div>

            {/* Itinerary */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-primary mb-8 flex items-center gap-2">
                <div className="w-2 h-8 bg-secondary rounded-full"></div>
                Lịch Trình Tour
              </h2>
              
              <div className="flex flex-col gap-6">
                {tour.itinerary?.map((item) => (
                  <div key={item.day} className="relative pl-12 pb-8 border-l-2 border-dashed border-primary/30 last:border-0 last:pb-0">
                    <div className="absolute left-[-11px] top-0 w-5 h-5 bg-primary rounded-full border-4 border-white shadow-sm"></div>
                    <div className="bg-primary text-white px-4 py-1 rounded-lg text-xs font-bold inline-block mb-3 uppercase">
                      Ngày {item.day} | {item.title}
                    </div>
                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">{item.content}</p>
                      <div className="aspect-video rounded-xl overflow-hidden max-w-md">
                        <img src={`https://picsum.photos/seed/day-${item.day}/600/400`} alt="Day" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar - Booking Form */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden sticky top-24">
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-xl font-bold text-primary mb-4">Chuyến Đi Của Bạn</h3>
                <div className="flex gap-4 mb-4">
                  <img src={tour.image} alt="Tour" className="w-24 h-24 rounded-xl object-cover" referrerPolicy="no-referrer" />
                  <div className="flex flex-col gap-1">
                    <h4 className="font-bold text-sm line-clamp-2">{tour.title}</h4>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                    </div>
                    <span className="text-[10px] text-gray-400">128 lượt đánh giá</span>
                  </div>
                </div>
                
                <div className="flex flex-col gap-3 text-sm">
                  <div className="flex items-center gap-3 text-gray-600">
                    <MapPin size={16} className="text-primary" />
                    <span>Mã Tour: <span className="font-bold text-gray-900">{tour.id}</span></span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Clock size={16} className="text-primary" />
                    <span>Thời Gian: <span className="font-bold text-gray-900">{tour.duration}</span></span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <User size={16} className="text-primary" />
                    <span>Phương Tiện: <span className="font-bold text-gray-900">Ô tô 45 chỗ</span></span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Calendar size={16} className="text-primary" />
                    <span>Ngày Khởi Hành: <span className="font-bold text-gray-900">{tour.startDate}</span></span>
                  </div>
                </div>
              </div>

              <div className="p-6 flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                  <label className="text-sm font-bold text-gray-700">Số Lượng Hành Khách</label>
                  
                  {/* Adult */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">Người lớn:</span>
                      <span className="text-[10px] text-gray-400">{tour.price.toLocaleString()}đ</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={() => handleQuantityChange('adults', -1)} className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"><Minus size={14} /></button>
                      <span className="w-4 text-center font-bold">{quantities.adults}</span>
                      <button onClick={() => handleQuantityChange('adults', 1)} className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"><Plus size={14} /></button>
                    </div>
                  </div>

                  {/* Children */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">Trẻ em:</span>
                      <span className="text-[10px] text-gray-400">{(tour.price * 0.75).toLocaleString()}đ</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={() => handleQuantityChange('children', -1)} className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"><Minus size={14} /></button>
                      <span className="w-4 text-center font-bold">{quantities.children}</span>
                      <button onClick={() => handleQuantityChange('children', 1)} className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"><Plus size={14} /></button>
                    </div>
                  </div>

                  {/* Infant */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">Em bé:</span>
                      <span className="text-[10px] text-gray-400">{(tour.price * 0.25).toLocaleString()}đ</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={() => handleQuantityChange('infants', -1)} className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"><Minus size={14} /></button>
                      <span className="w-4 text-center font-bold">{quantities.infants}</span>
                      <button onClick={() => handleQuantityChange('infants', 1)} className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"><Plus size={14} /></button>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100 flex justify-between items-end">
                  <span className="font-bold text-gray-600">Tổng cộng:</span>
                  <span className="text-2xl font-black text-primary">{totalPrice.toLocaleString()}đ</span>
                </div>

                <button 
                  onClick={handleAddToCart}
                  className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all shadow-lg"
                >
                  Thêm Vào Giỏ Hàng
                </button>
                <button className="w-full bg-secondary text-white py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all shadow-lg">
                  Đặt Ngay
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourDetail;
