import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order, OrderResponse } from '../models/order';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private http = inject(HttpClient);

  private apiUrl = 'https://dummyjson.com/carts/add';

  confirmedOrder: Order | null = null;

  orderId: number = 0;

  placeOrder(order: Order): Observable<OrderResponse> {

    const body = {
      userId: 1,

      products: order.products.map(item => ({
        id: item.product.id,
        quantity: item.quantity
      }))
    };

    return this.http.post<OrderResponse>(
      this.apiUrl,
      body
    );

  }

}