import { Component, inject } from '@angular/core';
import { OrderService } from '../services/order';

@Component({
  selector: 'app-order-confirmation',
  standalone: false,
  templateUrl: './order-confirmation.html',
  styleUrl: './order-confirmation.css'
})
export class OrderConfirmation {

  orderService = inject(OrderService);

  order = this.orderService.confirmedOrder;

  orderId = this.orderService.orderId;

}