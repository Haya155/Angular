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

  productService = inject(ProductService);
  route = inject(ActivatedRoute);//جبت رقم المنتج من الرابط

  productId: number = 0;
  selectedProduct: Product | undefined;

  ngOnInit(): void {

    this.productId = Number(
      this.route.snapshot.paramMap.get('id')//استخرجنا رقم المنتج
    );

    this.selectedProduct =
      this.productService.getProductById(this.productId);//ببعث رقم المنتج للسيرفيس والسيرفيس ببحث عنه وبرجع المنتج المطلوب 
  }
}