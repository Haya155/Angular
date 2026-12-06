import { Injectable } from '@angular/core';
import { ApiProduct } from '../models/api-product';
import { CartItem } from '../models/cart-item';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private items: CartItem[] = [];

  addToCart(product: ApiProduct): void {

    const existingItem = this.items.find(
      item => item.product.id === product.id
    );

    if (existingItem) {

      if (existingItem.quantity < product.stock) {
        existingItem.quantity++;
      }

    } else if (product.stock > 0) {

      this.items.push({
        product: product,
        quantity: 1
      });

    }
  }

  getCartItems(): CartItem[] {
    return this.items;
  }

  removeFromCart(id: number): void {

    this.items = this.items.filter(
      item => item.product.id !== id
    );

  }

  increaseQuantity(id: number): void {

    const item = this.items.find(
      item => item.product.id === id
    );

    if (item && item.quantity < item.product.stock) {
      item.quantity++;
    }

  }

  decreaseQuantity(id: number): void {

    const item = this.items.find(
      item => item.product.id === id
    );

    if (item && item.quantity > 1) {
      item.quantity--;
    }

  }
  getSubtotal(item: CartItem): number {

  const price = item.product.price;

  const discount = item.product.discountPercentage;

  const finalPrice = price - (price * discount / 100);

  return finalPrice * item.quantity;

}
getTotal(): number {

  let total = 0;

  for (let item of this.items) {

    total += this.getSubtotal(item);

  }

  return total;

}
clearCart(): void {
  this.items = [];
}

}