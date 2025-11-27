export interface Product {
  id: number;
  name: string;
  type: 'boots' | 'sneakers' | 'accessories';
  price: number;
  new: boolean;
  image: string;
}

export interface CartItem extends Product {
  size: number;
}
