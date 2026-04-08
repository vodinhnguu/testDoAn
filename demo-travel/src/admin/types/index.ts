export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  avatar?: string;
}

export interface DashboardStats {
  totalUsers: number;
  totalOrders: number;
  totalRevenue: number;
  revenueData: { month: string; amount: number }[];
  recentOrders: any[];
}

export interface Category {
  id: string;
  name: string;
  image: string;
  position: number;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface Tour {
  id: string;
  title: string;
  image: string;
  price: {
    adult: number;
    child: number;
    infant: number;
  };
  remainingSlots: {
    adult: number;
    child: number;
    infant: number;
  };
  position: number;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
  location: string;
  category: string;
}
