import { create } from 'zustand';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  sizes: string[];
}

interface CartItem extends Product {
  selectedSize: string;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (product: Product, size: string) => void;
  removeItem: (id: string, size: string) => void;
  clearCart: () => void;
  total: () => number;
}

export const useCart = create<CartStore>((set, get) => ({
  items: [],
  addItem: (product, size) => {
    set((state) => {
      const existingProduct = state.items.find(item => item.id === product.id && item.selectedSize === size);
      if (existingProduct) {
        return {
          items: state.items.map(item =>
            item.id === product.id && item.selectedSize === size
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return { items: [...state.items, { ...product, selectedSize: size, quantity: 1 }] };
    });
  },
  removeItem: (id, size) => {
    set((state) => ({
      items: state.items.filter(item => !(item.id === id && item.selectedSize === size))
    }));
  },
  clearCart: () => set({ items: [] }),
  total: () => get().items.reduce((total, item) => total + (item.price * item.quantity), 0)
}));
