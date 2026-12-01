export type ProductCategory = 'all' | 'soaps' | 'laundry' | 'oils' | 'gift-sets';

export interface ScentNote {
  top: string[];
  heart: string[];
  base: string[];
}

export interface Product {
  id: string;
  name: string;
  tamilName?: string;
  category: 'soaps' | 'laundry' | 'oils' | 'gift-sets';
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  weightOrVolume: string;
  tag?: string;
  rating: number;
  reviewCount: number;
  image: string;
  shortDescription: string;
  fullDescription: string;
  ingredients: string[];
  benefits: string[];
  scentNotes: ScentNote;
  usageInstructions: string;
  isBestseller?: boolean;
  inStock: boolean;
  variants?: {
    id: string;
    label: string;
    weight: string;
    price: number;
    originalPrice?: number;
  }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: string;
}

export interface OrderDetails {
  fullName: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: 'cod' | 'upi' | 'whatsapp';
  notes?: string;
}
