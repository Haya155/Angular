import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  templateUrl: './special-offers.html',
  styleUrl: './special-offers.css',
})
export class SpecialOffers implements OnInit {

    products: Product[] = [];

    private productService = inject(ProductService);

    ngOnInit(): void {
        this.products = this.productService.getDiscountedProducts();
    }

    getFinalPrice(product: Product): number {
        return this.productService.getFinalPrice(product);
    }
}