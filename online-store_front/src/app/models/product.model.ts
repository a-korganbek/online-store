export interface Category {
  id: number;
  name: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  rating: number;
  image: string;
  link: string;
  category: number;
  likes: number;
  is_active: boolean;
  count: number;
}