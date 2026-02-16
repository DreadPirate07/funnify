import { Injectable,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { switchMap } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})



export class CartService {

  private readonly http = inject(HttpClient);
  private readonly cartUrl = 'http://localhost:3000/cart';

  getCart() {
    return this.http.get<any[]>(this.cartUrl);
  }

  addToCart(product: any) {
    // 🔥 Check using productId instead of id
    return this.http.get<any[]>(`${this.cartUrl}?productId=${product.id}`).pipe(
      switchMap(items => {

        if (items.length > 0) {
          const item = items[0];
          item.quantity += 1;

          return this.http.put(`${this.cartUrl}/${item.id}`, item);
        } else {
          // 🔥 Let json-server generate cart id automatically
          return this.http.post(this.cartUrl, {
            productId: product.id,
            brand: product.brand,
            name: product.name,
            price: product.price,
            oldPrice: product.oldPrice,
            image: product.image,
            quantity: 1
          });
        }

      })
    );
  }

  decreaseQuantity(product: any) {
    return this.http.get<any[]>(`${this.cartUrl}?productId=${product.id}`).pipe(
      switchMap(items => {

        if (items.length > 0) {
          const item = items[0];

          if (item.quantity > 1) {
            item.quantity -= 1;
            return this.http.put(`${this.cartUrl}/${item.id}`, item);
          } else {
            return this.http.delete(`${this.cartUrl}/${item.id}`);
          }
        }

        return of(null);
      })
    );
  }
}
