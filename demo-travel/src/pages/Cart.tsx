import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowLeft, CreditCard, Wallet, Banknote } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const checkoutSchema = z.object({
  fullName: z.string().min(2, 'Họ tên phải ít nhất 2 ký tự'),
  phone: z.string().min(10, 'Số điện thoại không hợp lệ'),
  email: z.string().email('Email không hợp lệ'),
  address: z.string().min(5, 'Địa chỉ phải ít nhất 5 ký tự'),
  paymentMethod: z.enum(['cash', 'momo', 'bank']),
  note: z.string().optional(),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

const Cart = () => {
  const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCartStore();
  
  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      paymentMethod: 'bank'
    }
  });

  const onSubmit = (data: CheckoutFormData) => {
    console.log('Order Data:', { items, customer: data, total: totalPrice() });
    alert('Đặt tour thành công! Chúng tôi sẽ liên hệ với bạn sớm nhất.');
    clearCart();
  };

  if (items.length === 0) {
    return (
      <div className="container py-32 text-center">
        <div className="max-w-md mx-auto flex flex-col gap-6 items-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
            <Trash2 size={48} />
          </div>
          <h2 className="text-2xl font-bold">Giỏ hàng của bạn đang trống</h2>
          <p className="text-gray-500">Hãy khám phá thêm các tour du lịch hấp dẫn và chọn cho mình hành trình ưng ý nhất.</p>
          <Link to="/" className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-opacity-90 transition-all">
            Quay lại Trang Chủ
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container">
        <div className="flex items-center gap-2 mb-8">
          <Link to="/" className="text-primary hover:underline flex items-center gap-1">
            <ArrowLeft size={16} />
            Quay lại mua hàng
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left - Cart Items & Form */}
          <div className="w-full lg:w-2/3 flex flex-col gap-8">
            {/* Cart Items */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-primary p-4 text-white font-bold">Giỏ Hàng ({items.length})</div>
              <div className="p-6 flex flex-col gap-6">
                {items.map((item) => (
                  <div key={item.id} className="flex flex-col sm:flex-row gap-6 pb-6 border-b border-gray-100 last:border-0 last:pb-0">
                    <img src={item.image} alt={item.title} className="w-full sm:w-32 h-32 rounded-2xl object-cover" referrerPolicy="no-referrer" />
                    <div className="flex-1 flex flex-col gap-2">
                      <div className="flex justify-between items-start gap-4">
                        <h3 className="font-bold text-gray-900 leading-tight">{item.title}</h3>
                        <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                          <Trash2 size={20} />
                        </button>
                      </div>
                      <div className="text-xs text-gray-500 flex flex-wrap gap-x-4 gap-y-1">
                        <span>Mã Tour: {item.id}</span>
                        <span>Khởi hành: {item.startDate}</span>
                        <span>Nơi khởi hành: Hà Nội</span>
                      </div>
                      
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex gap-4">
                          {/* Adults */}
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] text-gray-400 uppercase font-bold">Người lớn</span>
                            <div className="flex items-center gap-2 bg-gray-50 px-2 py-1 rounded-lg border">
                              <button onClick={() => updateQuantity(item.id, { ...item.quantity, adults: Math.max(1, item.quantity.adults - 1) })} className="text-primary"><Minus size={12} /></button>
                              <span className="text-xs font-bold w-4 text-center">{item.quantity.adults}</span>
                              <button onClick={() => updateQuantity(item.id, { ...item.quantity, adults: item.quantity.adults + 1 })} className="text-primary"><Plus size={12} /></button>
                            </div>
                          </div>
                          {/* Children */}
                          <div className="flex flex-col gap-1">
                            <span className="text-[10px] text-gray-400 uppercase font-bold">Trẻ em</span>
                            <div className="flex items-center gap-2 bg-gray-50 px-2 py-1 rounded-lg border">
                              <button onClick={() => updateQuantity(item.id, { ...item.quantity, children: Math.max(0, item.quantity.children - 1) })} className="text-primary"><Minus size={12} /></button>
                              <span className="text-xs font-bold w-4 text-center">{item.quantity.children}</span>
                              <button onClick={() => updateQuantity(item.id, { ...item.quantity, children: item.quantity.children + 1 })} className="text-primary"><Plus size={12} /></button>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-lg font-black text-primary">{item.totalPrice.toLocaleString()}đ</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer Info Form */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-primary p-4 text-white font-bold">Thông Tin Khách Hàng</div>
              <div className="p-8">
                <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-gray-700">Họ và tên *</label>
                    <input {...register('fullName')} className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="Nhập họ tên..." />
                    {errors.fullName && <span className="text-xs text-red-500">{errors.fullName.message}</span>}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-gray-700">Số điện thoại *</label>
                    <input {...register('phone')} className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="Nhập số điện thoại..." />
                    {errors.phone && <span className="text-xs text-red-500">{errors.phone.message}</span>}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-gray-700">Email *</label>
                    <input {...register('email')} className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="Nhập email..." />
                    {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-gray-700">Địa chỉ *</label>
                    <input {...register('address')} className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="Nhập địa chỉ..." />
                    {errors.address && <span className="text-xs text-red-500">{errors.address.message}</span>}
                  </div>
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-sm font-bold text-gray-700">Ghi chú</label>
                    <textarea {...register('note')} rows={3} className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="Yêu cầu đặc biệt..."></textarea>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Right - Summary & Payment */}
          <div className="w-full lg:w-1/3 flex flex-col gap-8">
            {/* Payment Methods */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-primary p-4 text-white font-bold">Phương Thức Thanh Toán</div>
              <div className="p-6 flex flex-col gap-4">
                <label className="flex items-center gap-4 p-4 border rounded-2xl cursor-pointer hover:bg-gray-50 transition-all">
                  <input type="radio" value="cash" {...register('paymentMethod')} className="w-4 h-4 text-primary" />
                  <Banknote className="text-gray-400" />
                  <span className="text-sm font-medium">Thanh toán tiền mặt</span>
                </label>
                <label className="flex items-center gap-4 p-4 border rounded-2xl cursor-pointer hover:bg-gray-50 transition-all">
                  <input type="radio" value="momo" {...register('paymentMethod')} className="w-4 h-4 text-primary" />
                  <Wallet className="text-gray-400" />
                  <span className="text-sm font-medium">Ví MoMo</span>
                </label>
                <label className="flex items-center gap-4 p-4 border rounded-2xl cursor-pointer hover:bg-gray-50 transition-all">
                  <input type="radio" value="bank" {...register('paymentMethod')} className="w-4 h-4 text-primary" />
                  <CreditCard className="text-gray-400" />
                  <span className="text-sm font-medium">Chuyển khoản ngân hàng</span>
                </label>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="p-8 flex flex-col gap-6">
                <div className="flex flex-col gap-4 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Tổng tiền:</span>
                    <span className="font-bold text-gray-900">{totalPrice().toLocaleString()}đ</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Giảm giá:</span>
                    <span className="font-bold text-green-500">-0đ</span>
                  </div>
                  <div className="pt-4 border-t flex justify-between items-end">
                    <span className="font-bold text-gray-900">Thành tiền:</span>
                    <span className="text-3xl font-black text-primary">{totalPrice().toLocaleString()}đ</span>
                  </div>
                </div>

                <button 
                  type="submit" 
                  form="checkout-form"
                  className="w-full bg-secondary text-white py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all shadow-lg text-lg uppercase tracking-wider"
                >
                  Đặt Tour Ngay
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
