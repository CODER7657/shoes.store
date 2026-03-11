import { createContext, useContext, useState, type ReactNode } from 'react';

export interface ProductItem {
  id: number | string;
  name: string;
  price: string;
  colorway: string;
  tag: string;
  image?: string;
  desc?: string;
}

export interface CartItem extends ProductItem {
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  isCartOpen: boolean;
  isProductModalOpen: boolean;
  selectedProduct: ProductItem | null;
  addToCart: (product: ProductItem) => void;
  removeFromCart: (productId: number | string) => void;
  updateQuantity: (productId: number | string, quantity: number) => void;
  openCart: () => void;
  closeCart: () => void;
  openProductModal: (product: ProductItem) => void;
  closeProductModal: () => void;
  cartTotal: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { readonly children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const addToCart = (product: ProductItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    // Optional: auto-open cart when adding an item
    setIsCartOpen(true);
    setIsProductModalOpen(false);
  };

  const removeFromCart = (productId: number | string) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId: number | string, quantity: number) => {
    const safeQuantity = Math.max(1, quantity);
    setCart((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity: safeQuantity } : item))
    );
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const openProductModal = (product: ProductItem) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };
  const closeProductModal = () => {
    setIsProductModalOpen(false);
    setTimeout(() => setSelectedProduct(null), 300); // Allow exit animation to run
  };

  // Convert string price (e.g., "$170") to number for calculation
  const cartTotal = cart.reduce((total, item) => {
    const numericPrice = parseFloat(item.price.replace(/[^0-9.-]+/g, '')) || 0;
    return total + numericPrice * item.quantity;
  }, 0);

  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        isProductModalOpen,
        selectedProduct,
        addToCart,
        removeFromCart,
        updateQuantity,
        openCart,
        closeCart,
        openProductModal,
        closeProductModal,
        cartTotal,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
