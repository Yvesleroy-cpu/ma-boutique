import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product, DeliveryOption, PromoCode } from '../types';
import { PRODUCTS, DELIVERY_OPTIONS, PROMO_CODES } from '../data/products';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, qty?: number, color?: string, size?: string) => void;
  updateQty: (itemId: number, delta: number) => void;
  removeItem: (itemId: number) => void;
  clearCart: () => void;
  appliedPromo: PromoCode | null;
  applyPromo: (code: string) => { success: boolean; message: string };
  removePromo: () => void;
  selectedDelivery: DeliveryOption;
  setDelivery: (opt: DeliveryOption) => void;
  selectedPayment: string;
  setSelectedPayment: (id: string) => void;
  subtotal: number;
  discountAmount: number;
  deliveryPrice: number;
  totalPrice: number;
  totalItemsCount: number;
  favorites: number[];
  toggleFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  selectedProductDetail: Product | null;
  setSelectedProductDetail: (p: Product | null) => void;
  currentPage: 'home' | 'catalog' | 'cart' | 'product';
  setCurrentPage: (page: 'home' | 'catalog' | 'cart' | 'product') => void;
  openProduct: (product: Product) => void;
  isPageLoading: boolean;
  pageLoadingLabel: string;
  triggerLoader: (label?: string, duration?: number) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = 'maboutique_cart_v2';
const FAVORITES_KEY = 'maboutique_favorites';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize cart with sample data matching template or localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    // Default initial cart matching the Alafia template bon de commande
    return [
      {
        id: 1,
        productId: 1,
        name: "Agbada Kente Royal",
        category: "Tenue Cérémonie",
        price: 124000,
        oldPrice: 175000,
        disc: "−29%",
        img: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=500&h=600&fit=crop",
        variant: "Or & Brun · Taille M",
        size: "M",
        color: "Or & Brun",
        qty: 1
      },
      {
        id: 2,
        productId: 4,
        name: "Ceinture Cuir Tressé",
        category: "Accessoire",
        price: 22000,
        oldPrice: 30000,
        disc: "−27%",
        img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=600&fit=crop",
        variant: "Caramel · Taille 90cm",
        size: "90cm",
        color: "Caramel",
        qty: 1
      },
      {
        id: 3,
        productId: 5,
        name: "Babouche Artisanale",
        category: "Chaussures",
        price: 38000,
        oldPrice: 52000,
        disc: "−27%",
        img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&h=600&fit=crop",
        variant: "Marron · Pointure 43",
        size: "43",
        color: "Marron",
        qty: 1
      }
    ];
  });

  const [favorites, setFavorites] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      return saved ? JSON.parse(saved) : [1];
    } catch {
      return [1];
    }
  });

  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(PROMO_CODES.ALAFIA15);
  const [selectedDelivery, setDelivery] = useState<DeliveryOption>(DELIVERY_OPTIONS[0]);
  const [selectedPayment, setSelectedPayment] = useState<string>('wave');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedProductDetail, setSelectedProductDetail] = useState<Product | null>(null);
  const [currentPage, setCurrentPageRaw] = useState<'home' | 'catalog' | 'cart' | 'product'>('home');
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [pageLoadingLabel, setPageLoadingLabel] = useState('Ma Boutique');

  const triggerLoader = (label: string = 'Ma Boutique', duration: number = 750) => {
    setPageLoadingLabel(label);
    setIsPageLoading(true);
    setTimeout(() => {
      setIsPageLoading(false);
    }, duration);
  };

  const setCurrentPage = (page: 'home' | 'catalog' | 'cart' | 'product') => {
    if (page === currentPage) return;
    const pageLabels: Record<string, string> = {
      home: 'Retour à l\'accueil...',
      catalog: 'Ouverture du catalogue...',
      cart: 'Préparation de la commande...',
      product: 'Consultation de la pièce...'
    };
    setPageLoadingLabel(pageLabels[page] || 'Ma Boutique');
    setIsPageLoading(true);
    setCurrentPageRaw(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setIsPageLoading(false);
    }, 750);
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const addToCart = (product: Product, qty: number = 1, color?: string, size?: string) => {
    const chosenColor = color || product.colors[0]?.name || 'Standard';
    const chosenSize = size || product.sizes[0] || 'Standard';
    const variantDesc = `${chosenColor} · ${chosenSize.startsWith('Taille') || chosenSize.includes('cm') ? chosenSize : `Taille ${chosenSize}`}`;

    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.productId === product.id && item.color === chosenColor && item.size === chosenSize
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        const newQty = Math.min(8, updated[existingIdx].qty + qty);
        updated[existingIdx] = { ...updated[existingIdx], qty: newQty };
        return updated;
      } else {
        const newItem: CartItem = {
          id: Date.now() + Math.floor(Math.random() * 1000),
          productId: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          oldPrice: product.oldPrice,
          disc: product.badge,
          img: product.img,
          variant: variantDesc,
          size: chosenSize,
          color: chosenColor,
          qty: Math.min(8, qty)
        };
        return [...prev, newItem];
      }
    });

    showToast(`✓ ${product.name} ajouté au panier`);
  };

  const updateQty = (itemId: number, delta: number) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.id === itemId);
      if (idx === -1) return prev;

      const newQty = prev[idx].qty + delta;
      if (newQty < 1) {
        return prev.filter((i) => i.id !== itemId);
      }
      const updated = [...prev];
      updated[idx] = { ...updated[idx], qty: Math.min(8, newQty) };
      return updated;
    });
  };

  const removeItem = (itemId: number) => {
    setCart((prev) => prev.filter((i) => i.id !== itemId));
    showToast('Article retiré du panier');
  };

  const clearCart = () => {
    setCart([]);
  };

  const applyPromo = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (PROMO_CODES[clean]) {
      setAppliedPromo(PROMO_CODES[clean]);
      showToast(`Code ${clean} activé (−${PROMO_CODES[clean].discountPercentage}%)`);
      return { success: true, message: `Code ${clean} appliqué avec succès !` };
    }
    return { success: false, message: 'Code promotionnel invalide ou expiré.' };
  };

  const removePromo = () => {
    setAppliedPromo(null);
    showToast('Code promo retiré');
  };

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        showToast('Retiré des favoris');
        return prev.filter((favId) => favId !== id);
      } else {
        showToast('Ajouté à vos favoris ♡');
        return [...prev, id];
      }
    });
  };

  const isFavorite = (id: number) => favorites.includes(id);

  const openProduct = (product: Product) => {
    setSelectedProductDetail(product);
    setPageLoadingLabel(`Découverte de « ${product.name} »...`);
    setIsPageLoading(true);
    setCurrentPageRaw('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setIsPageLoading(false);
    }, 750);
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discountRate = appliedPromo ? appliedPromo.discountPercentage / 100 : 0;
  const discountAmount = Math.round(subtotal * discountRate);
  const deliveryPrice = cart.length > 0 ? selectedDelivery.price : 0;
  const totalPrice = Math.max(0, subtotal - discountAmount) + deliveryPrice;
  const totalItemsCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQty,
        removeItem,
        clearCart,
        appliedPromo,
        applyPromo,
        removePromo,
        selectedDelivery,
        setDelivery,
        selectedPayment,
        setSelectedPayment,
        subtotal,
        discountAmount,
        deliveryPrice,
        totalPrice,
        totalItemsCount,
        favorites,
        toggleFavorite,
        isFavorite,
        toastMessage,
        showToast,
        selectedProductDetail,
        setSelectedProductDetail,
        currentPage,
        setCurrentPage,
        openProduct,
        isPageLoading,
        pageLoadingLabel,
        triggerLoader
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
