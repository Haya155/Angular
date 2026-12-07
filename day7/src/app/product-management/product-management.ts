import {Component, OnInit,inject,ChangeDetectorRef} from '@angular/core';
import { ProductService } from '../services/product.service';
import { ApiProduct } from '../models/api-product';

@Component({
  selector: 'app-product-management',
  standalone: false,
  templateUrl: './product-management.html',
  styleUrl: './product-management.css'
})
export class ProductManagement implements OnInit {

  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);

  products: ApiProduct[] = [];

  selectedProduct: ApiProduct | null = null;

  message: string = '';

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
  editProduct(id: number): void {
  this.productService.getProductById(id).subscribe(data => {

    this.selectedProduct = data;

    this.cdr.detectChanges();

  });
}
updateProduct(): void {
  if (this.selectedProduct) {

    this.productService.updateProduct(
      this.selectedProduct.id,
      this.selectedProduct
    ).subscribe(data => {

      this.products = this.products.map(product =>
        product.id === data.id ? data : product
      );

      this.message = 'Product updated successfully!';

      this.selectedProduct = null;

      this.cdr.detectChanges();

    });
  }
}
deleteProduct(id: number): void {

  if (confirm('Are you sure you want to delete this product?')) {

    this.productService.deleteProduct(id).subscribe(data => {

      this.products = this.products.filter(
        product => product.id !== id
      );

      this.message = 'Product deleted successfully!';

      this.cdr.detectChanges();

    });

  }
}
}