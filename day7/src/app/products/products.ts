import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { ProductService } from '../services/product.service';
import { ApiProduct } from '../models/api-product';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {

  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);
cartService = inject(CartService);
  products: ApiProduct[] = [];
addToCart(product: ApiProduct): void {

  this.cartService.addToCart(product);

  alert('Product added to cart successfully!');

}


  ngOnInit(): void {
    this.productService.getProducts().subscribe(data => {
      this.products = data.products.filter(p =>
      p.category === 'laptops' ||
      p.category === 'smartphones' ||
      p.category === 'tablets' ||
      p.category === 'mobile-accessories'
    );

      this.cdr.detectChanges();
    });
  }
}