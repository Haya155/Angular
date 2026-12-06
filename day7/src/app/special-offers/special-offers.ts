import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { ProductService } from '../services/product.service';
import { ApiProduct } from '../models/api-product';
import { CartService } from '../services/cart';
@Component({
  selector: 'app-special-offers',
  standalone: false,
  templateUrl: './special-offers.html',
  styleUrl: './special-offers.css'
})
export class SpecialOffers implements OnInit {

  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);

  products: ApiProduct[] = [];
  cartService = inject(CartService);

addToCart(product: ApiProduct): void {
  this.cartService.addToCart(product);
}

  ngOnInit(): void {

    this.productService.getDiscountedProducts()
      .subscribe(data => {

        this.products = data.products.filter(p =>
          (p.category === 'laptops' ||
           p.category === 'smartphones' ||
           p.category === 'tablets' ||
           p.category === 'mobile-accessories') &&
           p.discountPercentage > 0
        );

        this.cdr.detectChanges();

      });
  }
  getFinalPrice(price: number, discount: number): number {
  return price - (price * discount / 100);
}
}