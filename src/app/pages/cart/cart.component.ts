import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from './cart.service';
import { CartItem } from './cart-item.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
})
export class CartComponent implements OnInit {

  cartItems: CartItem[] = [];
  taxRate = 0.01;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  // ===== LOAD CART FROM DB =====
  loadCart(): void {
    this.cartService.getCartItems().subscribe({
      next: (items) => {
        this.cartItems = items;
      },
      error: (err) => {
        console.error('Error loading cart:', err);
      }
    });
  }

  // ===== CALCULATED VALUES =====
  get subtotal(): number {
    return this.cartService.calculateTotal(this.cartItems);
  }

  get tax(): number {
    return +(this.subtotal * this.taxRate).toFixed(2);
  }

  get total(): number {
    return this.subtotal + this.tax;
  }

  // ===== QUANTITY INCREASE =====
  inc(item: CartItem): void {
    this.cartService.updateQuantity(item, +1)?.subscribe(() => {
      this.loadCart();
    });
  }

  // ===== QUANTITY DECREASE =====
  dec(item: CartItem): void {
    this.cartService.updateQuantity(item, -1)?.subscribe(() => {
      this.loadCart();
    });
  }

  // ===== REMOVE ITEM =====
  remove(item: CartItem): void {
    if (!item.id) return;

    this.cartService.removeItem(item.id).subscribe(() => {
      this.loadCart();
    });
  }

  // ===== LINE TOTAL =====
  lineTotal(item: CartItem): number {
    return item.price * item.quantity;
  }

  // ===== TRACK BY =====
  trackByProductId = (_: number, item: CartItem) => item.productId;
}
