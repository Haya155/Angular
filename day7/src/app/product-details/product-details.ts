import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {

    productId: number = 0;

    selectedProduct: Product | undefined;

    finalPrice: number = 0;

    private productService = inject(ProductService);

    private route = inject(ActivatedRoute);

    ngOnInit(): void {
      this.productId = Number(this.route.snapshot.paramMap.get('id'));
      this.selectedProduct=this.productService.getProductById(this.productId);
      if (this.selectedProduct) {this.finalPrice = this.productService.getFinalPrice(this.selectedProduct);
}


    }
}
