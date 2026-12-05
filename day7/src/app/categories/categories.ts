import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories implements OnInit {

    categories: string[] = [];

    selectedCategory: string = '';

    selectedProducts: Product[] = [];

    private productService = inject(ProductService);

    ngOnInit(): void {
     this.categories=this.productService.getCategories();
    }
     selectCategory(category: string): void {
        this.selectedCategory = category;
        this.selectedProducts = this.productService.getProductsByCategory(category);
    }
    getCategoryCount(category: string): number {
    return this.productService.getProductsByCategory(category).length;
    }
}
