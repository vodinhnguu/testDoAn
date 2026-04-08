import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  ChevronDown, 
  ChevronUp, 
  GripVertical,
  X,
  Image as ImageIcon,
  ArrowLeft
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { useTourStore } from '../../store/useTourStore';
import { Tour } from '../../types';

const TourForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { addTour, updateTour, getTourById } = useTourStore();
  const isEdit = !!id;

  const [formData, setFormData] = useState<Partial<Tour>>({
    title: '',
    category: 'domestic',
    position: 1,
    status: 'active',
    price: 0,
    childPrice: 0,
    infantPrice: 0,
    originalPrice: 0,
    remainingSlots: 0,
    childRemainingSlots: 0,
    infantRemainingSlots: 0,
    duration: '',
    startDate: '',
    location: '',
    description: '',
    image: 'https://picsum.photos/seed/tour/800/600',
    itinerary: [{ day: 1, title: '', content: '' }]
  });

  useEffect(() => {
    if (isEdit) {
      const tour = getTourById(id);
      if (tour) {
        setFormData(tour);
      }
    }
  }, [id, isEdit, getTourById]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : value
    }));
  };

  const handleItineraryChange = (index: number, field: string, value: string) => {
    const newItinerary = [...(formData.itinerary || [])];
    newItinerary[index] = { ...newItinerary[index], [field]: value };
    setFormData(prev => ({ ...prev, itinerary: newItinerary }));
  };

  const addDay = () => {
    const newItinerary = [...(formData.itinerary || [])];
    newItinerary.push({ day: newItinerary.length + 1, title: '', content: '' });
    setFormData(prev => ({ ...prev, itinerary: newItinerary }));
  };

  const removeDay = (index: number) => {
    const newItinerary = (formData.itinerary || [])
      .filter((_, i) => i !== index)
      .map((day, i) => ({ ...day, day: i + 1 }));
    setFormData(prev => ({ ...prev, itinerary: newItinerary }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isEdit && id) {
      updateTour(id, {
        ...formData,
        updatedAt: new Date().toLocaleString()
      });
    } else {
      const newTour: Tour = {
        ...formData as Tour,
        id: `T${Date.now()}`,
        rating: 5.0,
        reviewsCount: 0,
        createdAt: new Date().toLocaleString(),
        updatedAt: new Date().toLocaleString()
      };
      addTour(newTour);
    }
    
    navigate('/admin/tours');
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-2xl font-bold text-gray-800">{isEdit ? 'Chỉnh sửa tour' : 'Tạo tour'}</h2>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-8">
        {/* Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700">Tên tour</label>
            <input 
              type="text" 
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Tour Hạ Long" 
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none" 
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700">Danh mục</label>
            <select 
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
            >
              <option value="domestic">Trong nước</option>
              <option value="international">Nước ngoài</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700">Vị trí</label>
            <input 
              type="number" 
              name="position"
              value={formData.position}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none" 
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700">Trạng thái</label>
            <select 
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
            >
              <option value="active">Hoạt động</option>
              <option value="inactive">Tạm dừng</option>
            </select>
          </div>
        </div>

        {/* Image Upload */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-700">Ảnh đại diện (URL)</label>
          <div className="flex gap-4">
            <div className="relative w-40 h-40 flex-shrink-0">
              <div className="w-full h-full border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center gap-2 overflow-hidden">
                {formData.image ? (
                  <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <>
                    <ImageIcon className="text-gray-400" />
                    <span className="text-xs text-gray-400">Xem trước</span>
                  </>
                )}
              </div>
            </div>
            <div className="flex-grow space-y-1">
              <input 
                type="text" 
                name="image"
                value={formData.image}
                onChange={handleInputChange}
                placeholder="https://example.com/image.jpg" 
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none" 
              />
              <p className="text-xs text-gray-400 italic">* Hiện tại chỉ hỗ trợ link ảnh trực tiếp</p>
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="font-bold text-gray-800 border-b pb-2">Giá cũ (nếu có)</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <label className="w-24 text-xs text-gray-500">Người lớn</label>
                <input 
                  type="number" 
                  name="originalPrice"
                  value={formData.originalPrice}
                  onChange={handleInputChange}
                  className="flex-grow px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none" 
                />
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="font-bold text-gray-800 border-b pb-2">Giá hiện tại</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <label className="w-24 text-xs text-gray-500">Người lớn</label>
                <input 
                  type="number" 
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="flex-grow px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none" 
                  required
                />
              </div>
              <div className="flex items-center gap-4">
                <label className="w-24 text-xs text-gray-500">Trẻ em</label>
                <input 
                  type="number" 
                  name="childPrice"
                  value={formData.childPrice}
                  onChange={handleInputChange}
                  className="flex-grow px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none" 
                />
              </div>
              <div className="flex items-center gap-4">
                <label className="w-24 text-xs text-gray-500">Em bé</label>
                <input 
                  type="number" 
                  name="infantPrice"
                  value={formData.infantPrice}
                  onChange={handleInputChange}
                  className="flex-grow px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none" 
                />
              </div>
            </div>
          </div>
        </div>

        {/* Slots & Locations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="font-bold text-gray-800 border-b pb-2">Số lượng chỗ trống</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <label className="w-24 text-xs text-gray-500">Người lớn</label>
                <input 
                  type="number" 
                  name="remainingSlots"
                  value={formData.remainingSlots}
                  onChange={handleInputChange}
                  className="flex-grow px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none" 
                />
              </div>
              <div className="flex items-center gap-4">
                <label className="w-24 text-xs text-gray-500">Trẻ em</label>
                <input 
                  type="number" 
                  name="childRemainingSlots"
                  value={formData.childRemainingSlots}
                  onChange={handleInputChange}
                  className="flex-grow px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none" 
                />
              </div>
              <div className="flex items-center gap-4">
                <label className="w-24 text-xs text-gray-500">Em bé</label>
                <input 
                  type="number" 
                  name="infantRemainingSlots"
                  value={formData.infantRemainingSlots}
                  onChange={handleInputChange}
                  className="flex-grow px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none" 
                />
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="font-bold text-gray-800 border-b pb-2">Địa điểm tour</h3>
            <div className="space-y-1">
              <input 
                type="text" 
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder="Ví dụ: Hà Nội, Đà Nẵng, SaPa" 
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none" 
              />
            </div>
          </div>
        </div>

        {/* Other Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700">Thời gian</label>
            <input 
              type="text" 
              name="duration"
              value={formData.duration}
              onChange={handleInputChange}
              placeholder="6 Ngày 5 Đêm" 
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none" 
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700">Ngày khởi hành</label>
            <input 
              type="text" 
              name="startDate"
              value={formData.startDate}
              onChange={handleInputChange}
              placeholder="12/12/2024" 
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none" 
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-bold text-gray-700">Thông tin tour</label>
          <textarea 
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            rows={6} 
            placeholder="Thông tin tour..." 
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none resize-none" 
          />
        </div>

        {/* Itinerary Accordion */}
        <div className="space-y-4">
          <h3 className="font-bold text-gray-800 border-b pb-2">Lịch trình tour</h3>
          <div className="space-y-4">
            {formData.itinerary?.map((day, index) => (
              <div key={index} className="border rounded-xl overflow-hidden">
                <div className="bg-gray-50 p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 flex-grow">
                    <GripVertical className="text-gray-400 cursor-move" size={20} />
                    <input 
                      type="text" 
                      value={day.title}
                      onChange={(e) => handleItineraryChange(index, 'title', e.target.value)}
                      placeholder={`NGÀY ${day.day} | TIÊU ĐỀ...`}
                      className="flex-grow bg-transparent font-bold text-gray-800 outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => removeDay(index)} className="p-2 hover:bg-red-50 text-red-500 rounded-lg">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <textarea 
                    rows={4} 
                    value={day.content}
                    onChange={(e) => handleItineraryChange(index, 'content', e.target.value)}
                    placeholder={`Nội dung chi tiết ngày ${day.day}...`}
                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none resize-none"
                  />
                </div>
              </div>
            ))}
          </div>
          <button 
            type="button"
            onClick={addDay}
            className="flex items-center gap-2 text-primary font-bold hover:underline"
          >
            <Plus size={18} />
            Thêm lịch trình
          </button>
        </div>

        {/* Actions */}
        <div className="pt-8 border-t flex flex-col items-center gap-4">
          <button type="submit" className="w-full max-w-md bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg">
            {isEdit ? 'Cập nhật' : 'Tạo mới'}
          </button>
          <button type="button" onClick={() => navigate(-1)} className="text-primary font-bold hover:underline">
            Quay lại danh sách
          </button>
        </div>
      </form>
    </div>
  );
};

export default TourForm;
