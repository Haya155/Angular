import { Component,inject,OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';
@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {
 welcomeMessage: string = 'welcome to electroshop';
 description: string = 'Discover the latest electronics and special offers.';
 products: Product[] = [];
 totalProducts: number = 0;
 availableProducts: number = 0;
 discountedProducts: number = 0;
 private productService=inject(ProductService);
ngOnInit(): void {
  this.products = this.productService.getProducts();

  this.totalProducts = this.productService.getTotalProducts();

  this.availableProducts = this.productService.getAvailableProductCount();

  this.discountedProducts = this.productService.getDiscountedProductCount();
}



}
