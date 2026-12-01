import { Component, inject } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Router } from '@angular/router';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-add-product',
  standalone: false,
  styleUrl: './add-product.css',
  templateUrl: './add-product.html',
})
export class AddProduct {

  name: string = "";
  description: string = "";
  price: number = 0;
  category: string = "";
  image: string = "";
  isAvailable: boolean = true;
  discount: number = 0;

  productService = inject(ProductService);
  router = inject(Router);

  addProduct(): void {

    let newProduct: Product = {
      id: Date.now(),
      name: this.name,
      description: this.description,
      price: this.price,
      category: this.category,
      image: this.image,
      isAvailable: this.isAvailable,
      discount: this.discount
    };

    this.productService.addProduct(newProduct);

    this.router.navigate(['/products']);
  }
}