import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Calendar, Clock, User } from 'lucide-react';
import { Tour } from '../../types';
import { cn } from '../../lib/utils';

interface TourCardProps {
  tour: Tour;
  variant?: 'default' | 'flash-sale';
}

const TourCard: React.FC<TourCardProps> = ({ tour, variant = 'default' }) => {
  const isFlashSale = variant === 'flash-sale';

  return (
    <div className={cn(
      "bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100",
      isFlashSale && "border-primary/20"
    )}>
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={tour.image} 
          alt={tour.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {tour.discount && (
            <span className="bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
              GIẢM -{tour.discount}%
            </span>
          )}
          {isFlashSale && (
            <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              ⚡ Flash Sale
            </span>
          )}
        </div>

        <button className="absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-600 hover:bg-white hover:text-red-500 transition-all shadow-sm">
          <Star size={16} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-3">
        <h3 className="font-bold text-gray-900 line-clamp-2 min-h-[3rem] group-hover:text-primary transition-colors">
          <Link to={`/tour/${tour.id}`}>{tour.title}</Link>
        </h3>

        <div className="flex flex-col gap-2 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <MapPin size={14} className="text-primary" />
            <span>Mã Tour: {tour.id}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar size={14} className="text-primary" />
            <span>Ngày Khởi Hành: {tour.startDate}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={14} className="text-primary" />
            <span>Thời Gian: {tour.duration}</span>
          </div>
        </div>

        {/* Rating & Slots */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-50">
          <div className="flex items-center gap-1">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} fill={i < Math.floor(tour.rating) ? "currentColor" : "none"} />
              ))}
            </div>
            <span className="text-[10px] text-gray-400">({tour.reviewsCount})</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[10px] text-gray-400">Số chỗ còn:</span>
            <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded-full">{tour.remainingSlots}</span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-end justify-between mt-1">
          <div className="flex flex-col">
            {tour.originalPrice && (
              <span className="text-xs text-gray-400 line-through">{tour.originalPrice.toLocaleString()}đ</span>
            )}
            <span className="text-lg font-bold text-secondary">{tour.price.toLocaleString()}đ</span>
          </div>
          <Link 
            to={`/tour/${tour.id}`}
            className="bg-primary text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-opacity-90 transition-all"
          >
            Chi Tiết
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TourCard;
