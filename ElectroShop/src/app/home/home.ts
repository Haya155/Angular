import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {
storeName: string = "ElectroShop";
welcomeMessage: string = "Welcome to ElectroShop";
storeDescription: string = "Your favorite electronics store";
offer: string = "Get 20% off selected products";

totalProducts: number = 0;
availableProducts: number = 0;

 productService = inject(ProductService);
 featuredProducts: Product[] = [];
 ngOnInit(): void {
  this.featuredProducts = this.productService.getProducts().slice(0, 4);

  this.productService.getProductCount().subscribe(data => {this.totalProducts = data;
});

  this.productService.getAvailableProductCount().subscribe(data => {this.availableProducts = data;
});
}

}
