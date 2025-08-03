export interface ProductType {
  id: number;
  title: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  category: string;
  colors: string[];
  sizes: string[];
  image: string;
}

export interface CartItemType extends ProductType {
  quantity: number;
  color: string;
  size: string;
}
