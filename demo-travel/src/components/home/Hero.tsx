import React, { useState } from 'react';
import { Search, MapPin, Users, Calendar, ChevronDown } from 'lucide-react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { motion } from 'motion/react';

const Hero = () => {
  const [startDate, setStartDate] = useState<Date | null>(new Date());
  
  return (
    <section className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/travel-hero/1920/1080" 
          alt="Travel Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"></div>
      </div>

      {/* Content */}
      <div className="container relative z-10 text-center text-white px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold mb-4 tracking-tight"
        >
          Du lịch Châu Á - Khám phá Mỹ, Úc, Âu <br />
          <span className="text-secondary">Đi nơi đâu bạn muốn</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto mb-12"
        >
          Trải nghiệm những hành trình tuyệt vời cùng 28.TRAVEL. <br className="hidden md:block" /> 
          Chúng tôi mang đến cho bạn những tour du lịch chất lượng nhất.
        </motion.p>

        {/* Search Form */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white/20 backdrop-blur-md p-6 rounded-3xl max-w-4xl mx-auto shadow-2xl border border-white/30"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Destination */}
            <div className="relative">
              <div className="bg-white rounded-2xl p-3 flex items-center gap-3 text-gray-700">
                <MapPin className="text-primary shrink-0" size={20} />
                <div className="flex flex-col items-start w-full">
                  <span className="text-[10px] uppercase font-bold text-gray-400">Điểm đến</span>
                  <input 
                    type="text" 
                    placeholder="Bạn muốn đi đâu?" 
                    className="w-full bg-transparent focus:outline-none text-sm font-medium"
                  />
                </div>
                <ChevronDown size={16} className="text-gray-400" />
              </div>
            </div>

            {/* Guests */}
            <div className="relative">
              <div className="bg-white rounded-2xl p-3 flex items-center gap-3 text-gray-700">
                <Users className="text-primary shrink-0" size={20} />
                <div className="flex flex-col items-start w-full">
                  <span className="text-[10px] uppercase font-bold text-gray-400">Số lượng</span>
                  <select className="w-full bg-transparent focus:outline-none text-sm font-medium appearance-none">
                    <option>1 Người lớn, 0 Trẻ em</option>
                    <option>2 Người lớn, 0 Trẻ em</option>
                    <option>2 Người lớn, 1 Trẻ em</option>
                  </select>
                </div>
                <ChevronDown size={16} className="text-gray-400" />
              </div>
            </div>

            {/* Date & Button */}
            <div className="flex gap-2">
              <div className="bg-white rounded-2xl p-3 flex items-center gap-3 text-gray-700 flex-1">
                <Calendar className="text-primary shrink-0" size={20} />
                <div className="flex flex-col items-start w-full">
                  <span className="text-[10px] uppercase font-bold text-gray-400">Lịch khởi hành</span>
                  <DatePicker
                    selected={startDate}
                    onChange={(date) => setStartDate(date)}
                    className="w-full bg-transparent focus:outline-none text-sm font-medium"
                    dateFormat="dd/MM/yyyy"
                  />
                </div>
              </div>
              <button className="bg-primary hover:bg-opacity-90 text-white w-14 h-14 rounded-2xl flex items-center justify-center transition-all shadow-lg shrink-0">
                <Search size={24} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Social Floating */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-20">
        {['facebook', 'instagram', 'whatsapp', 'youtube'].map((social) => (
          <a 
            key={social} 
            href="#" 
            className="w-10 h-10 bg-primary text-white flex items-center justify-center rounded-lg hover:bg-secondary transition-all shadow-lg"
          >
            <span className="sr-only">{social}</span>
            <div className="w-5 h-5 bg-white/20 rounded-sm"></div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Hero;
