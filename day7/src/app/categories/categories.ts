import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { ProductService } from '../services/product.service';
import { ApiProduct } from '../models/api-product';
@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories implements OnInit {

  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);
  products: ApiProduct[] = [];
  categories: string[] = [];
  selectedCategory: string = '';
  ngOnInit(): void {
    this.productService.getCategories().subscribe(data => {

      this.categories = data.filter(c =>
        c === 'laptops' ||
        c === 'smartphones' ||
        c === 'tablets' ||
        c === 'mobile-accessories'
      );

      this.cdr.detectChanges();
    });
  }selectCategory(category: string): void {

  this.selectedCategory = category;

  this.productService.getProductsByCategory(category)
    .subscribe(data => {

      this.products = data.products;
      this.cdr.detectChanges();

    });
}
}
