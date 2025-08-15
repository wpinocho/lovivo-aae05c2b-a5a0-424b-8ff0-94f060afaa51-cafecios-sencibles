export interface Coffee {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  roastLevel: 'Light' | 'Medium' | 'Dark';
  origin: string;
}

export interface CartItem extends Coffee {
  quantity: number;
}