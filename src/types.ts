export interface ColorOption {
  name: string;
  gradient: string;
  bgPos?: string;
}

export interface Product {
  id: number;
  name: string;
  subtitle?: string;
  category: string;
  categoryTag?: string;
  price: number;
  oldPrice: number;
  rating: number;
  reviews: number;
  img: string;
  images: string[];
  badge: string;
  variant: string;
  editionBadge?: string;
  serialNumber?: string;
  inStockCount: number;
  deliveryTime: string;
  story: string;
  craftsmanship: {
    icon: string;
    title: string;
    desc: string;
  }[];
  colors: ColorOption[];
  sizes: string[];
  unavailableSizes?: string[];
  featured?: boolean;
}

export interface CartItem {
  id: number;
  productId: number;
  name: string;
  category: string;
  price: number;
  oldPrice: number;
  disc: string;
  img: string;
  variant: string;
  size: string;
  color: string;
  qty: number;
}

export interface DeliveryOption {
  id: string;
  name: string;
  desc: string;
  price: number;
}

export interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  desc?: string;
}

export interface Testimonial {
  id: number;
  stars: number;
  text: string;
  client: string;
  location: string;
}

export interface PromoCode {
  code: string;
  discountPercentage: number;
  description: string;
}
