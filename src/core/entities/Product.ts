export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  condition: 'Mint' | 'Excellent' | 'Good' | 'Fair';
  stock: number;
  createdAt: string;
}
