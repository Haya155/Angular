
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { products } from '../products/products';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {

  /*@Input() productName: string = "";
  @Input() productDescription: string = "";
  @Input() productPrice: number = 0;
  @Input() isAvailable: boolean = false;
@Input() productImage: string = "";
  @Output() cartAdded = new EventEmitter<{
    name: string;
    quantity: number;
  }>();


  quantity = signal(1);

  increaseQuantity(): void {
    this.quantity.update(value => value + 1);
  }

  decreaseQuantity(): void {
    if (this.quantity() > 1) {
      this.quantity.update(value => value - 1);
    }
  }

  addToCart(): void {
    this.cartAdded.emit({
      name: this.productName,
      quantity: this.quantity()
    });
  }
*/
  productId: number = 0;
  selectedProduct: any = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {

    this.productId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    for (let item of products) {
      if (item.id === this.productId) {
        this.selectedProduct = item;
        break;
      }
    }
  }}