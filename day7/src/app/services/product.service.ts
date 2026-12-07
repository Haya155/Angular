import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ProductsResponse } from '../models/api-product';
import { ApiProduct } from '../models/api-product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private http = inject(HttpClient);

  private apiUrl = 'https://dummyjson.com/products';

  getProducts() {
    return this.http.get<ProductsResponse>(
      this.apiUrl + '?limit=0'
    );
  }
  getCategories() {
  return this.http.get<string[]>(
    this.apiUrl + '/category-list'
  );
}
getProductsByCategory(category: string) {
  return this.http.get<ProductsResponse>(
    this.apiUrl + '/category/' + category
  );
}
getProductById(id: number) {
  return this.http.get<ApiProduct>(
    this.apiUrl + '/' + id
  );
}
getDiscountedProducts() {
  return this.http.get<ProductsResponse>(
    this.apiUrl + '?limit=0'
  );

}
updateProduct(id: number, product: ApiProduct) {
  return this.http.put<ApiProduct>(this.apiUrl+'/'+id,product);
  

}
deleteProduct(id: number) {
return this.http.delete<ApiProduct>(this.apiUrl+'/'+id);
}
}
