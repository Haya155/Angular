import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product.service';
import { ApiProduct } from '../models/api-product';
import { CartService } from '../services/cart';
@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {

  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);
isLoading: boolean = true;
isNotFound: boolean = false;
  productId: number = 0;
  selectedProduct: ApiProduct | null = null;
cartService = inject(CartService);

addToCart(product: ApiProduct): void {
  this.cartService.addToCart(product);
}
  ngOnInit(): void {

  this.productId = Number(
    this.route.snapshot.paramMap.get('id')
  );

  this.productService.getProductById(this.productId)
    .subscribe({

      next: (data) => {
        this.selectedProduct = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },

      error: (err) => {
        this.isNotFound = err.status === 404;
        this.isLoading = false;
        this.cdr.detectChanges();
      }

    });
}
getFinalPrice(price: number, discount: number): number {
  return price - (price * discount / 100);
}
}