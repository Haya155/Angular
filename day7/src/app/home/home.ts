import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { ProductService } from '../services/product.service';
import { ApiProduct } from '../models/api-product';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);

  products: ApiProduct[] = [];
  featuredProducts: ApiProduct[] = [];

  totalProducts: number = 0;
  availableProducts: number = 0;
  discountedProducts: number = 0;
welcomeMessage: string = 'Welcome to ElectroShop';

description: string = 'Discover the latest electronics and special offers.';
  ngOnInit(): void {

    this.productService.getProducts().subscribe(data => {

      this.products = data.products.filter(p =>
        p.category === 'laptops' ||
        p.category === 'smartphones' ||
        p.category === 'tablets' ||
        p.category === 'mobile-accessories'
      );

      this.featuredProducts = this.products.slice(0, 4);

      this.totalProducts = this.products.length;

      this.availableProducts = this.products.filter(
        p => p.stock > 0
      ).length;

      this.discountedProducts = this.products.filter(
        p => p.discountPercentage > 0
      ).length;

      this.cdr.detectChanges();

    });
  }
}