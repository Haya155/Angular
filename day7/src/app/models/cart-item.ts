import { ApiProduct } from './api-product';

export interface CartItem {
  product: ApiProduct;
  quantity: number;
}