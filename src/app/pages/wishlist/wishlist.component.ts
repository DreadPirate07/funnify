import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WishlistService } from './wishlist.service';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './wishlist.component.html',
  styleUrls: ['./wishlist.component.css']
})
export class WishlistComponent implements OnInit {

  private readonly wishlistService = inject(WishlistService);

  wishlistItems: any[] = [];

  ngOnInit() {
    this.loadWishlist();
  }

  loadWishlist() {
    this.wishlistService.getWishlist().subscribe(data => {
      this.wishlistItems = data;
    });
  }

  removeFromWishlist(item: any) {
    if (!item.id) return;

    this.wishlistService.removeFromWishlist(item.id)
      .subscribe(() => this.loadWishlist());
  }

  addToCart(item: any) {
    this.wishlistService.addToCart(item)
      .subscribe();
  }

  toggleWishlist(product: any) {
  if (!product.id) return;

  this.wishlistService.removeFromWishlist(product.id)
    .subscribe(() => this.loadWishlist());
}


}
