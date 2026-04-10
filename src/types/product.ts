export interface ProductVariant {
  id: string;
  name: string;
  price: number;
  inStock: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: "music" | "apparel" | "accessories" | "digital";
  description: string;
  images: string[];
  inStock: boolean;
  badge?: string;
  variants?: ProductVariant[];
}
