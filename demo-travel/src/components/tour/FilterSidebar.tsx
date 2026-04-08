import React, { useState } from 'react';
import { Filter, ChevronDown, Calendar, Users, MapPin } from 'lucide-react';
import DatePicker from 'react-datepicker';

const FilterSidebar = () => {
  const [startDate, setStartDate] = useState<Date | null>(null);

  return (
    <aside className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
      <div className="bg-primary p-4 flex items-center gap-2 text-white">
        <Filter size={20} />
        <h3 className="font-bold uppercase tracking-wider">Bộ Lọc</h3>
      </div>

      <div className="p-6 flex flex-col gap-8">
        {/* Destination */}
        <div className="flex flex-col gap-3">
          <label className="text-sm font-bold text-gray-700">Điểm đi</label>
          <div className="relative">
            <select className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none">
              <option>Hà Nội</option>
              <option>TP. Hồ Chí Minh</option>
              <option>Đà Nẵng</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-sm font-bold text-gray-700">Điểm đến</label>
          <div className="relative">
            <select className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none">
              <option>-- Chọn điểm đến --</option>
              <option>Phú Quốc</option>
              <option>SaPa</option>
              <option>Đà Nẵng</option>
              <option>Nhật Bản</option>
              <option>Châu Âu</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          </div>
        </div>

        {/* Date */}
        <div className="flex flex-col gap-3">
          <label className="text-sm font-bold text-gray-700">Ngày khởi hành</label>
          <div className="relative">
            <DatePicker
              selected={startDate}
              onChange={(date) => setStartDate(date)}
              placeholderText="dd/mm/yyyy"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              dateFormat="dd/MM/yyyy"
            />
            <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
          </div>
        </div>

        {/* Guests */}
        <div className="flex flex-col gap-4">
          <label className="text-sm font-bold text-gray-700">Số Lượng Hành Khách</label>
          
          <div className="flex flex-col gap-3">
            {['Người lớn', 'Trẻ em', 'Em bé'].map((type) => (
              <div key={type} className="flex items-center justify-between bg-gray-50 p-3 rounded-xl border border-gray-100">
                <span className="text-sm text-gray-600">{type}:</span>
                <div className="flex items-center gap-3">
                  <button className="w-6 h-6 rounded-md bg-white border border-gray-200 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all">-</button>
                  <span className="text-sm font-bold">0</span>
                  <button className="w-6 h-6 rounded-md bg-white border border-gray-200 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all">+</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="flex flex-col gap-3">
          <label className="text-sm font-bold text-gray-700">Mức giá</label>
          <div className="relative">
            <select className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none">
              <option>-- Chọn khoảng giá --</option>
              <option>Dưới 5 triệu</option>
              <option>5 - 10 triệu</option>
              <option>10 - 20 triệu</option>
              <option>Trên 20 triệu</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          </div>
        </div>

        <button className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all shadow-lg mt-4">
          Áp Dụng
        </button>
      </div>
    </aside>
  );
};

export default FilterSidebar;
