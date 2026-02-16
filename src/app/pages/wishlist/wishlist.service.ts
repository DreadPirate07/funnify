import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class WishlistService {

  private wishlistUrl = 'http://localhost:3000/wishlist';
  private cartUrl = 'http://localhost:3000/cart';

  constructor(private http: HttpClient) {}

  getWishlist(): Observable<any[]> {
    return this.http.get<any[]>(this.wishlistUrl);
  }

  removeFromWishlist(id: string) {
    return this.http.delete(`${this.wishlistUrl}/${id}`);
  }

  addToCart(item: any) {
    return this.http.post(this.cartUrl, {
      ...item,
      quantity: 1
    });
  }
}
