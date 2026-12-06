import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../services/cart';
import { OrderService } from '../services/order';
import { Order } from '../models/order';

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout {

  cartService = inject(CartService);
  orderService = inject(OrderService);
  router = inject(Router);
  cdr = inject(ChangeDetectorRef);

  customerName = '';
  email = '';
  phone = '';
  address = '';

  isSubmitting = false;
  errorMessage = '';

  get items() {
    return this.cartService.getCartItems();
  }

  getTotal(): number {
    return this.cartService.getTotal();
  }

  placeOrder(): void {

    if (this.items.length === 0 || this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    const order: Order = {
      customerName: this.customerName,
      email: this.email,
      phone: this.phone,
      address: this.address,

      products: this.items.map(item => ({
        product: item.product,
        quantity: item.quantity
      })),

      total: this.getTotal()
    };

    this.orderService.placeOrder(order).subscribe({

      next: response => {

        this.orderService.orderId = response.id;

        this.orderService.confirmedOrder = order;

        this.cartService.clearCart();

        this.isSubmitting = false;

        this.router.navigate(['/order-confirmation']);

      },

      error: () => {

        this.errorMessage = 'Failed to place order. Please try again.';

        this.isSubmitting = false;

        this.cdr.detectChanges();

      }

    });

  }

}