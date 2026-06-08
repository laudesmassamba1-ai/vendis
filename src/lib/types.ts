export type CartItem = {
  id: number;
  slug: string;
  name: string;
  price: number; // unit price in cents
  image: string;
  quantity: number;
};
