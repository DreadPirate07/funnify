export interface CartItem {
  id?: string;        // JSON-server id (string in your case)
  productId: number;
  brand: string;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  quantity: number;
}
