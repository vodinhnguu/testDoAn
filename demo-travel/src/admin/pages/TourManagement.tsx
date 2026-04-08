import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  ChevronLeft, 
  ChevronRight,
  RefreshCcw,
  Eye,
  Trash
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { Link } from 'react-router-dom';
import { useTourStore } from '../../store/useTourStore';

const TourManagement = ({ isTrash = false }: { isTrash?: boolean }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const { tours, deleteTour, updateTour } = useTourStore();

  const filteredTours = tours.filter(tour => {
    const matchesSearch = tour.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTrash = isTrash ? !!tour.deletedAt : !tour.deletedAt;
    return matchesSearch && matchesTrash;
  });

  const handleDelete = (id: string) => {
    if (isTrash) {
      // Permanent delete
      if (window.confirm('Bạn có chắc chắn muốn xóa vĩnh viễn tour này?')) {
        deleteTour(id);
      }
    } else {
      // Soft delete
      updateTour(id, { deletedAt: new Date().toLocaleString() });
    }
  };

  const handleRestore = (id: string) => {
    updateTour(id, { deletedAt: null });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-gray-800">
          {isTrash ? 'Thùng rác tour' : 'Quản lý tour'}
        </h2>
        {!isTrash && (
          <div className="flex items-center gap-3">
            <Link 
              to="/admin/tours/create"
              className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-lg"
            >
              <Plus size={20} />
              <span>Tạo mới</span>
            </Link>
            <Link 
              to="/admin/tours/trash"
              className="bg-red-50 text-red-500 px-6 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-red-100 transition-all border border-red-200"
            >
              <Trash size={20} />
              <span>Thùng rác</span>
            </Link>
          </div>
        )}
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg border border-gray-200 text-sm text-gray-600 cursor-pointer hover:bg-gray-100 transition-colors">
            <Filter size={16} />
            <span>Bộ lọc</span>
          </div>
          <select className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20">
            <option>Trạng thái</option>
            <option>Hoạt động</option>
            <option>Tạm dừng</option>
          </select>
          <select className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20">
            <option>Danh mục</option>
            <option>Miền Bắc</option>
            <option>Miền Trung</option>
          </select>
          <button className="text-red-500 text-sm font-bold flex items-center gap-1 hover:underline">
            <RefreshCcw size={14} />
            Xóa bộ lọc
          </button>
        </div>

        <div className="relative w-full lg:w-80">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Search size={18} />
          </div>
          <input
            type="text"
            placeholder="Tìm kiếm..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-transparent transition-all outline-none text-sm"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-bold">
              <tr>
                <th className="px-6 py-4 w-12">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary" />
                </th>
                <th className="px-6 py-4">Tên tour</th>
                <th className="px-6 py-4">Ảnh đại diện</th>
                <th className="px-6 py-4">Giá</th>
                <th className="px-6 py-4">Còn lại</th>
                <th className="px-6 py-4">Vị trí</th>
                <th className="px-6 py-4">Trạng thái</th>
                <th className="px-6 py-4">Tạo bởi</th>
                {isTrash ? <th className="px-6 py-4">Xóa bởi</th> : <th className="px-6 py-4">Cập nhật bởi</th>}
                <th className="px-6 py-4 text-right">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredTours.map((tour) => (
                <tr key={tour.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary" />
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-gray-800">{tour.title}</td>
                  <td className="px-6 py-4">
                    <div className="w-12 h-12 rounded-lg overflow-hidden border">
                      <img src={tour.image} alt={tour.title} className="w-full h-full object-cover" />
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-[10px] space-y-0.5">
                      <p className="text-gray-600">NL: <span className="font-bold text-gray-800">{tour.price.toLocaleString()}đ</span></p>
                      <p className="text-gray-600">TE: <span className="font-bold text-gray-800">{(tour.childPrice || 0).toLocaleString()}đ</span></p>
                      <p className="text-gray-600">EB: <span className="font-bold text-gray-800">{(tour.infantPrice || 0).toLocaleString()}đ</span></p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-[10px] space-y-0.5">
                      <p className="text-gray-600">NL: <span className="font-bold text-gray-800">{tour.remainingSlots}</span></p>
                      <p className="text-gray-600">TE: <span className="font-bold text-gray-800">{tour.childRemainingSlots || 0}</span></p>
                      <p className="text-gray-600">EB: <span className="font-bold text-gray-800">{tour.infantRemainingSlots || 0}</span></p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{tour.position}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase",
                      tour.status === 'active' ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                    )}>
                      {tour.status === 'active' ? 'Hoạt động' : 'Tạm dừng'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-gray-800">Admin</p>
                    <p className="text-[10px] text-gray-400">{tour.createdAt}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-gray-800">Admin</p>
                    <p className="text-[10px] text-gray-400">{isTrash ? tour.deletedAt : tour.updatedAt}</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {isTrash ? (
                        <>
                          <button 
                            onClick={() => handleRestore(tour.id)}
                            className="p-2 hover:bg-blue-50 rounded-lg text-gray-400 hover:text-blue-600 transition-colors" 
                            title="Khôi phục"
                          >
                            <RefreshCcw size={18} />
                          </button>
                          <button 
                            onClick={() => handleDelete(tour.id)}
                            className="p-2 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-600 transition-colors" 
                            title="Xóa vĩnh viễn"
                          >
                            <Trash2 size={18} />
                          </button>
                        </>
                      ) : (
                        <>
                          <Link 
                            to={`/admin/tours/edit/${tour.id}`}
                            className="p-2 hover:bg-blue-50 rounded-lg text-gray-400 hover:text-blue-600 transition-colors"
                          >
                            <Edit size={18} />
                          </Link>
                          <button 
                            onClick={() => handleDelete(tour.id)}
                            className="p-2 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-600 transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-6 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-gray-500">Hiển thị 1 - {filteredTours.length} của {filteredTours.length}</p>
          <div className="flex items-center gap-2">
            <button className="p-2 border rounded-lg text-gray-400 hover:bg-gray-50 disabled:opacity-50" disabled>
              <ChevronLeft size={18} />
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-white text-sm font-bold">1</button>
            <button className="p-2 border rounded-lg text-gray-400 hover:bg-gray-50" disabled>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


export default TourManagement;
