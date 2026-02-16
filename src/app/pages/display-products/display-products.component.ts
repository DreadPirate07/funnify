import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { WishlistService } from '../../core/services/wishlist.service';

@Component({
  selector: 'app-display-products',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './display-products.component.html',
  styleUrls: ['./display-products.component.css']
})
export class DisplayProductsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly http = inject(HttpClient);
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);
  private readonly wishlistService = inject(WishlistService);

  products: any[] = [];
  carouselSlides: any[] = [];
  categorySlug: string = 'all';
  category: string = '';
  categoryDisplayName: string = 'All Products';

  selectedBrand?: string;
  minPrice?: number;
  maxPrice?: number;
  selectedSort?: string;

  private categoryMap: Record<string, { filter: string; display: string }> = {
    'all':         { filter: '',            display: 'All Products' },
    'living-room': { filter: 'Living Room', display: 'Living Room' },
    'bedroom':     { filter: 'Bedroom',     display: 'Bedroom' },
    'dining-room': { filter: 'Dining Room', display: 'Dining Room' },
    'study-room':  { filter: 'Study Room',  display: 'Study Room' },
    'office':      { filter: 'Office',      display: 'Office' },
    'outdoor':     { filter: 'Outdoor',     display: 'Outdoor' },
  };

  ngOnInit() {
    this.route.params.subscribe(params => {
      const slug = params['category'] || 'all';
      this.categorySlug = slug;
      const mapped = this.categoryMap[slug];
      this.category = mapped ? mapped.filter : '';
      this.categoryDisplayName = mapped ? mapped.display : 'All Products';

      this.resetFilters();
      this.loadCarousel(slug);
    });
  }

  loadCarousel(slug: string) {
    this.http.get<any>(`http://localhost:3000/carousels/${slug}`).subscribe({
      next: (data) => {
        this.carouselSlides = data.slides || [];
      },
      error: () => {
        this.carouselSlides = [];
      }
    });
  }

  loadProducts() {
    this.productService.getProducts(
      this.category,
      this.selectedBrand,
      this.minPrice,
      this.maxPrice
    ).subscribe(data => {
      this.products = data;

      if (this.selectedSort === 'low') {
        this.products = [...this.products].sort((a, b) => a.price - b.price);
      }
      if (this.selectedSort === 'high') {
        this.products = [...this.products].sort((a, b) => b.price - a.price);
      }
    });
  }

  resetFilters() {
    this.selectedBrand = undefined;
    this.minPrice = undefined;
    this.maxPrice = undefined;
    this.selectedSort = undefined;
    this.loadProducts();
  }

  sortProducts(type: string) {
    this.selectedSort = type;
    this.loadProducts();
  }

  filterByBrand(brand: string) {
    this.selectedBrand = brand;
    this.loadProducts();
  }

  filterByPrice(min: number, max: number) {
    this.minPrice = min;
    this.maxPrice = max;
    this.loadProducts();
  }

  addToCart(product: any) {
    this.cartService.addToCart(product).subscribe(() => {
      alert('Added to cart!');
    });
  }

  toggleWishlist(product: any) {
    this.wishlistService.toggleWishlist(product).subscribe(() => {
      this.loadProducts();
    });
  }
}