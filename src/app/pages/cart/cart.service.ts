import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CartItem } from './cart-item.interface';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CartService {

  private cartUrl = 'http://localhost:3000/cart';

  constructor(private http: HttpClient) {}

  // ===== GET CART =====
  getCartItems(): Observable<CartItem[]> {
    return this.http.get<CartItem[]>(this.cartUrl);
  }

  // ===== ADD ITEM =====
  addItem(item: CartItem): Observable<CartItem> {
    return this.http.post<CartItem>(this.cartUrl, item);
  }

  // ===== REMOVE ITEM =====
  removeItem(id: string) {
    return this.http.delete(`${this.cartUrl}/${id}`);
  }

  // ===== UPDATE QUANTITY =====
  updateQuantity(item: CartItem, delta: number) {

    if (!item.id) return;

    const updatedQuantity = Math.max(1, item.quantity + delta);

    return this.http.patch(`${this.cartUrl}/${item.id}`, {
      quantity: updatedQuantity
    });
  }

  // ===== CALCULATE TOTAL =====
  calculateTotal(items: CartItem[]): number {
    return items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }
}
