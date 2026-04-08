import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Layers, 
  Map, 
  ShoppingCart, 
  Users, 
  ShieldCheck, 
  Settings, 
  LogOut, 
  Bell, 
  ChevronDown,
  Menu,
  X,
  User,
  Trash2,
  Plus
} from 'lucide-react';
import { useAdminStore } from '../store/useAdminStore';
import { cn } from '../../lib/utils';

const Sidebar = ({ isOpen, toggle }: { isOpen: boolean; toggle: () => void }) => {
  const location = useLocation();
  const logout = useAdminStore((state) => state.logout);
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Tổng quan', path: '/admin', icon: LayoutDashboard },
    { name: 'Quản lý danh mục', path: '/admin/categories', icon: Layers },
    { 
      name: 'Quản lý tour', 
      path: '/admin/tours', 
      icon: Map,
      subItems: [
        { name: 'Thêm mới', path: '/admin/tours/create', icon: Plus },
        { name: 'Thùng rác', path: '/admin/tours/trash', icon: Trash2 },
      ]
    },
    { name: 'Quản lý đơn hàng', path: '/admin/orders', icon: ShoppingCart },
    { name: 'Quản lý người dùng', path: '/admin/users', icon: Users },
    { name: 'Quản lý tài khoản quản trị', path: '/admin/admins', icon: ShieldCheck },
    { name: 'Nhóm quyền', path: '/admin/roles', icon: ShieldCheck },
    { name: 'Cài đặt chung', path: '/admin/settings', icon: Settings },
  ];

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <aside className={cn(
      "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r transition-transform duration-300 transform lg:translate-x-0",
      isOpen ? "translate-x-0" : "-translate-x-full"
    )}>
      <div className="h-full flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b flex items-center justify-between">
          <Link to="/admin" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">28</span>
            </div>
            <span className="text-xl font-bold text-primary">28Admin</span>
          </Link>
          <button onClick={toggle} className="lg:hidden text-gray-500">
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-grow p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <div key={item.name}>
              <Link
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                  location.pathname === item.path 
                    ? "bg-primary text-white" 
                    : "text-gray-600 hover:bg-gray-100"
                )}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.name}</span>
              </Link>
              {item.subItems && (
                <div className="ml-8 mt-1 space-y-1">
                  {item.subItems.map((sub) => (
                    <Link
                      key={sub.name}
                      to={sub.path}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors",
                        location.pathname === sub.path 
                          ? "text-primary font-bold" 
                          : "text-gray-500 hover:text-primary"
                      )}
                    >
                      <sub.icon size={16} />
                      <span>{sub.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-red-500 hover:bg-red-50 transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">Đăng xuất</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

const AdminHeader = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  const user = useAdminStore((state) => state.user);

  return (
    <header className="h-16 bg-white border-b sticky top-0 z-40 px-4 lg:px-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
          <Menu size={20} />
        </button>
        <h1 className="text-lg font-semibold text-gray-800 hidden md:block">
          Chào mừng trở lại, {user?.name || 'Admin'}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-gray-800">{user?.name || 'Lê Văn A'}</p>
            <p className="text-xs text-gray-500 capitalize">{user?.role || 'Admin'}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden border-2 border-primary/20">
            {user?.avatar ? (
              <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <User size={20} className="text-gray-400" />
            )}
          </div>
          <ChevronDown size={16} className="text-gray-400" />
        </div>
      </div>
    </header>
  );
};

export const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar isOpen={isSidebarOpen} toggle={() => setIsSidebarOpen(false)} />
      
      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className="lg:pl-64 flex flex-col min-h-screen">
        <AdminHeader toggleSidebar={() => setIsSidebarOpen(true)} />
        <main className="flex-grow p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};
