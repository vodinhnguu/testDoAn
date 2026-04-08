export interface Tour {
  id: string;
  title: string;
  image: string;
  price: number;
  childPrice?: number;
  infantPrice?: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviewsCount: number;
  duration: string;
  startDate: string;
  remainingSlots: number;
  childRemainingSlots?: number;
  infantRemainingSlots?: number;
  location: string;
  category: 'domestic' | 'international';
  description?: string;
  itinerary?: { day: number; title: string; content: string; image?: string }[];
  status: 'active' | 'inactive';
  position: number;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

export interface CartItem extends Tour {
  quantity: {
    adults: number;
    children: number;
    infants: number;
  };
  totalPrice: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  subCategories?: Category[];
}

export interface News {
  id: string;
  title: string;
  image: string;
  date: string;
  excerpt: string;
}
