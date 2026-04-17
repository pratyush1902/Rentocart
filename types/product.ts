export type ProductCategory = 'bed' | 'chair' | 'table' | 'fridge' | 'washing machine';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number; // monthly rental price
  deposit: number;
  type: 'inventory' | 'marketplace';
  image: string;
  description: string;
}
