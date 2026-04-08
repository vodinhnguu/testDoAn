import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem } from '../types';

interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: CartItem['quantity']) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (newItem) => {
        const existingItem = get().items.find((item) => item.id === newItem.id);
        if (existingItem) {
          set({
            items: get().items.map((item) =>
              item.id === newItem.id
                ? {
                    ...item,
                    quantity: {
                      adults: item.quantity.adults + newItem.quantity.adults,
                      children: item.quantity.children + newItem.quantity.children,
                      infants: item.quantity.infants + newItem.quantity.infants,
                    },
                    totalPrice: item.totalPrice + newItem.totalPrice,
                  }
                : item
            ),
          });
        } else {
          set({ items: [...get().items, newItem] });
        }
      },
      removeItem: (id) => set({ items: get().items.filter((item) => item.id !== id) }),
      updateQuantity: (id, quantity) => {
        set({
          items: get().items.map((item) => {
            if (item.id === id) {
              const adultPrice = item.price;
              const childPrice = item.price * 0.75;
              const infantPrice = item.price * 0.25;
              const newTotalPrice = 
                quantity.adults * adultPrice + 
                quantity.children * childPrice + 
                quantity.infants * infantPrice;
              
              return { ...item, quantity, totalPrice: newTotalPrice };
            }
            return item;
          }),
        });
      },
      clearCart: () => set({ items: [] }),
      totalItems: () => get().items.length,
      totalPrice: () => get().items.reduce((acc, item) => acc + item.totalPrice, 0),
    }),
    {
      name: 'cart-storage',
    }
  )
);
