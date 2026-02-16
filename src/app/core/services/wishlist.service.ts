import { Injectable ,inject} from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { switchMap } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})



export class WishlistService {

  private readonly http = inject(HttpClient);
  private readonly wishlistUrl = 'http://localhost:3000/wishlist';

  getWishlist() {
    return this.http.get<any[]>(this.wishlistUrl);
  }

  toggleWishlist(product: any) {

    return this.http
      .get<any[]>(`${this.wishlistUrl}?productId=${product.id}`)
      .pipe(
        switchMap(items => {

          if (items.length > 0) {
            // 🔥 Remove from wishlist
            return this.http.delete(`${this.wishlistUrl}/${items[0].id}`);
          } else {
            // 🔥 Add to wishlist
            return this.http.post(this.wishlistUrl, {
              productId: product.id,
              brand: product.brand,
              name: product.name,
              price: product.price,
              image: product.image
            });
          }

        })
      );
  }

  isInWishlist(productId: number) {
    return this.http.get<any[]>(`${this.wishlistUrl}?productId=${productId}`);
  }
}
