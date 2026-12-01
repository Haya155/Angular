import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {

  productService = inject(ProductService);

  products: Product[] = [];

  /*ngOnInit(): void {
    this.products = this.productService.getProducts();
  }*/
 ngOnInit(): void {
  this.productService.getProductsObservable().subscribe(data => {
     this.products = data;
    });
}
   /*deleteProduct(id: number): void {
    this.productService.deleteProduct(id);
    this.products = this.productService.getProducts();
  }*/
 deleteProduct(id: number): void {

  this.productService.deleteProduct(id);

  this.productService.getProductsObservable().subscribe(data => {
      this.products = data;
    });
}
}
  
  /*id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  isAvailable: boolean;
  category: string;
  discount?: number;
}[] = [
  {
    id: 1,
    name: "Laptop",
    description: "High-performance laptop",
    price: 750,
    image: "images/OIP.webp",
    isAvailable: true,
    category: "Computers",
    discount: 10
  },
  {
    id: 2,
    name: "Smartphone",
    description: "Latest smartphone",
    price: 450,
    image: "images/61Q6BzH+4vL._AC_SL1000_.jpg",
    isAvailable: true,
    category: "Electronics",
    discount: 10
  },
  {
    id: 3,
    name: "Headphones",
    description: "Wireless headphones",
    price: 80,
    image: "images/71NlbTSqHbL._AC_.jpg",
    isAvailable: true,
    category: "Accessories",
    discount: 10
  },
  {
    id: 4,
    name: "Smart Watch",
    description: "Smart fitness watch",
    price: 180,
    image: "images/smartwatch-huawei-watch-air-zrodlo-huawei-5.jpg",
    isAvailable: true,
    category: "Accessories",
    discount: 20
  },
  {
    id: 5,
    name: "Tablet",
    description: "Portable touchscreen tablet",
    price: 300,
    image: "images/616SXS5m0eL._AC_SL1500_.jpg",
    isAvailable: false,
    category: "Electronics",
    discount: 5
  },
  {
    id: 6,
    name: "Keyboard",
    description: "Computer keyboard",
    price: 65,
    image: "images/HP-125-Keyboard_28380c26-0caf-4c8c-b1b1-6c2410547a0d.9bd3c88a84953f565afe8b5a4265e6a6.avif",
    isAvailable: true,
    category: "Accessories"
  }
];

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {

  products = products;
*/
