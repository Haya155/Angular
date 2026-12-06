import { Component, inject } from '@angular/core';
import { CartService } from '../services/cart';
import { CartItem } from '../models/cart-item';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {

  cartService = inject(CartService);

  get items(): CartItem[] {
    return this.cartService.getCartItems();
  }

  removeFromCart(id: number): void {
    this.cartService.removeFromCart(id);
  }

  increaseQuantity(id: number): void {
    this.cartService.increaseQuantity(id);
  }

  decreaseQuantity(id: number): void {
    this.cartService.decreaseQuantity(id);
  }

  getSubtotal(item: CartItem): number {
    return this.cartService.getSubtotal(item);
  }

  getTotal(): number {
    return this.cartService.getTotal();
  }

}