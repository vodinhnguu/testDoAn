import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ChevronRight } from 'lucide-react';
import { News } from '../../types';

const NewsSection = () => {
  const news: News[] = [
    {
      id: '1',
      title: 'Top 5 điểm check in độc đáo tại Singapore',
      image: 'https://picsum.photos/seed/singapore-news/800/600',
      date: '23/05/2024',
      excerpt: 'Nếu bạn nghĩ du lịch Singapore rất nhàm chán vì chỉ mải quanh quẩn trong những khối bê tông vô cảm thì bạn "chắc chưa?".'
    },
    {
      id: '2',
      title: 'Homestay "cổ tích" giữa Đà Lạt mộng mơ',
      image: 'https://picsum.photos/seed/dalat-news/400/300',
      date: '23/05/2024',
      excerpt: 'Khám phá không gian yên bình tại homestay mới nổi.'
    },
    {
      id: '3',
      title: 'Đặc sản không thể bỏ qua khi đến với Đà Nẵng',
      image: 'https://picsum.photos/seed/danang-news/400/300',
      date: '23/05/2024',
      excerpt: 'Những món ăn làm nên tên tuổi của thành phố đáng sống.'
    },
    {
      id: '4',
      title: 'Đảo Phú Quý Bình Thuận hot trend năm 2024',
      image: 'https://picsum.photos/seed/phuquy-news/400/300',
      date: '23/05/2024',
      excerpt: 'Vẻ đẹp hoang sơ hút hồn giới trẻ.'
    },
    {
      id: '5',
      title: 'Trekking cắm trại tại Đà Lạt - Cảm nhận Đà Lạt qua từng...',
      image: 'https://picsum.photos/seed/trekking-news/400/300',
      date: '23/05/2024',
      excerpt: 'Trải nghiệm thiên nhiên hùng vĩ.'
    }
  ];

  const mainNews = news[0];
  const sideNews = news.slice(1);

  return (
    <section className="py-16 bg-white">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-primary uppercase mb-2">Tin Tức Mới</h2>
          <div className="w-24 h-1.5 bg-secondary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Main Featured News */}
          <div className="group">
            <Link to={`/tin-tuc/${mainNews.id}`} className="block overflow-hidden rounded-3xl relative aspect-video mb-6">
              <img 
                src={mainNews.image} 
                alt={mainNews.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-bold text-primary">
                {mainNews.date}
              </div>
            </Link>
            <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
              <Link to={`/tin-tuc/${mainNews.id}`}>{mainNews.title}</Link>
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">{mainNews.excerpt}</p>
            <Link to={`/tin-tuc/${mainNews.id}`} className="text-primary font-bold flex items-center gap-1 hover:text-secondary transition-colors">
              Đọc tiếp <ChevronRight size={18} />
            </Link>
          </div>

          {/* Side News Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {sideNews.map(item => (
              <div key={item.id} className="flex flex-col gap-3 group">
                <Link to={`/tin-tuc/${item.id}`} className="block overflow-hidden rounded-2xl relative aspect-[4/3]">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm px-3 py-0.5 rounded-full text-[10px] font-bold text-primary">
                    {item.date}
                  </div>
                </Link>
                <h4 className="font-bold text-sm line-clamp-2 group-hover:text-primary transition-colors">
                  <Link to={`/tin-tuc/${item.id}`}>{item.title}</Link>
                </h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
