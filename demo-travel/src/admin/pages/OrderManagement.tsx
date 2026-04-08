import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Eye, 
  ChevronLeft, 
  ChevronRight,
  RefreshCcw,
  MoreVertical,
  Edit
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useOrderStore, Order } from '../../store/useOrderStore';

const OrderManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { orders, updateOrderStatus, updatePaymentStatus } = useOrderStore();

  const filteredOrders = orders.filter(order => 
    order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.customer.phone.includes(searchTerm)
  );

  const handleStatusChange = (id: string, status: Order['status']) => {
    updateOrderStatus(id, status);
  };

  const handlePaymentStatusChange = (id: string, status: Order['payment']['status']) => {
    updatePaymentStatus(id, status);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Quản lý đơn hàng</h2>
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
            <option value="initial">Khởi tạo</option>
            <option value="processing">Đang xử lý</option>
            <option value="completed">Hoàn thành</option>
            <option value="cancelled">Đã hủy</option>
          </select>
          <select className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20">
            <option>Phương thức thanh toán</option>
            <option>Ví Momo</option>
            <option>Tiền mặt</option>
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
                <th className="px-6 py-4">Mã đơn</th>
                <th className="px-6 py-4">Thông tin khách</th>
                <th className="px-6 py-4">Danh sách tour</th>
                <th className="px-6 py-4">Thanh toán</th>
                <th className="px-6 py-4">Trạng thái</th>
                <th className="px-6 py-4">Ngày đặt</th>
                <th className="px-6 py-4 text-right">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4 text-sm font-bold text-primary">{order.id}</td>
                  <td className="px-6 py-4">
                    <div className="text-sm space-y-0.5">
                      <p className="font-bold text-gray-800">Họ tên: {order.customer.name}</p>
                      <p className="text-gray-500">SĐT: {order.customer.phone}</p>
                      <p className="text-gray-400 text-xs italic">{order.customer.note}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-2">
                      {order.tours.map((t, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="text-[10px]">
                            <p className="font-bold text-gray-800">{t.name}</p>
                            <p className="text-gray-500">{t.quantity} x {t.price.toLocaleString()}đ</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs space-y-1">
                      <p className="text-gray-500">Tổng tiền: <span className="font-bold text-gray-800">{order.payment.total.toLocaleString()}đ</span></p>
                      <p className="text-gray-500">Giảm: <span className="font-bold text-red-500">{order.payment.discount.toLocaleString()}đ</span></p>
                      <p className="text-[10px] text-gray-400">Mã giảm: {order.payment.code}</p>
                      <p className="text-gray-800 font-bold">Thanh toán: <span className="text-primary">{order.payment.final.toLocaleString()}đ</span></p>
                      <p className="text-[10px] text-gray-500">PTTT: {order.payment.method}</p>
                      <select 
                        value={order.payment.status}
                        onChange={(e) => handlePaymentStatusChange(order.id, e.target.value as any)}
                        className={cn(
                          "text-[10px] font-bold bg-transparent border-none p-0 outline-none cursor-pointer",
                          order.payment.status === 'paid' ? "text-green-500" : order.payment.status === 'cancelled' ? "text-red-500" : "text-orange-500"
                        )}
                      >
                        <option value="pending">Chờ thanh toán</option>
                        <option value="paid">Đã thanh toán</option>
                        <option value="cancelled">Đã hủy</option>
                      </select>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <select 
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value as any)}
                      className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase outline-none cursor-pointer",
                        order.status === 'completed' ? "bg-green-100 text-green-600" : 
                        order.status === 'cancelled' ? "bg-red-100 text-red-600" : 
                        order.status === 'processing' ? "bg-blue-100 text-blue-600" : "bg-orange-100 text-orange-600"
                      )}
                    >
                      <option value="initial">Khởi tạo</option>
                      <option value="processing">Đang xử lý</option>
                      <option value="completed">Hoàn thành</option>
                      <option value="cancelled">Đã hủy</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-[10px] text-gray-400">{order.createdAt}</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 hover:bg-blue-50 rounded-lg text-gray-400 hover:text-blue-600 transition-colors">
                        <Eye size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-6 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-gray-500">Hiển thị 1 - {filteredOrders.length} của {filteredOrders.length}</p>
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


export default OrderManagement;
