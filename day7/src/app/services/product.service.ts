import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
@Injectable({
    providedIn:'root'
})
export class ProductService {
private products:Product[]=
  [
      {
      id: 1,
      name: 'HP Laptop',
      description: 'High performance laptop for work and study',
      price: 750,
      category: 'Laptops',
      image: 'images/laptop.webp',
      isAvailable: true,
      discount: 10
    },
    {
      id: 2,
      name: 'Lenovo Laptop',
      description: 'Powerful laptop with long battery life',
      price: 650,
      category: 'Laptops',
      image: 'images/laptop.webp',
      isAvailable: true,
      discount: 15
    },
    {
      id: 3,
      name: 'Dell Laptop',
      description: 'Professional laptop for everyday use',
      price: 850,
      category: 'Laptops',
      image: 'images/laptop.webp',
      isAvailable: false,
      discount: 0
    },
    {
      id: 4,
      name: 'iPhone',
      description: 'Smartphone with advanced camera',
      price: 900,
      category: 'Smartphones',
      image: 'images/iphone18.webp',
      isAvailable: true,
      discount: 5
    },
    {
      id: 5,
      name: 'Samsung Galaxy',
      description: 'Modern smartphone with high quality display',
      price: 700,
      category: 'Smartphones',
      image: 'images/samsung.webp',
      isAvailable: true,
      discount: 10
    },
    {
      id: 6,
      name: 'Wireless Mouse',
      description: 'Comfortable wireless mouse',
      price: 25,
      category: 'Accessories',
      image: 'images/mouse.webp',
      isAvailable: true,
      discount: 0
    },
    {
      id: 7,
      name: 'Keyboard',
      description: 'High quality mechanical keyboard',
      price: 45,
      category: 'Accessories',
      image: 'images/keyboard.jpg',
      isAvailable: false,
      discount: 0
    },
    {
      id: 8,
      name: 'Headphones',
      description: 'Wireless headphones with clear sound',
      price: 80,
      category: 'Accessories',
      image: 'images/headphone.webp',
      isAvailable: true,
      discount: 20
    },
    {
      id: 9,
      name: 'PlayStation 5',
      description: 'Next generation gaming console',
      price: 500,
      category: 'Gaming',
      image: 'images/PS51.jpg',
      isAvailable: true,
      discount: 0
    },
    {
      id: 10,
      name: 'Gaming Monitor',
      description: 'High refresh rate gaming monitor',
      price: 300,
      category: 'Gaming',
      image: 'images/GamingMonitor.webp',
      isAvailable: true,
      discount: 25
    },
    {
      id: 11,
      name: 'Washing Machine',
      description: 'Energy efficient washing machine',
      price: 400,
      category: 'Home Appliances',
      image: 'images/WashingMachine.jpg',
      isAvailable: false,
      discount: 0
    },
    {
      id: 12,
      name: 'Microwave',
      description: 'Modern microwave for everyday cooking',
      price: 120,
      category: 'Home Appliances',
      image: 'images/Microwave.jpg',
      isAvailable: true,
      discount: 30
    }

  ];
    getProducts():Product[]{
       return this.products;
    }
    getProductById(id:number):Product|undefined{
        return this.products.find(v=>v.id===id);
    }
    getTotalProducts(): number {
        return this.products.length;
    }
    getAvailableProductCount(): number {
        return this.products.filter(v=>v.isAvailable).length;
    }
    getDiscountedProductCount(): number {
        return this.products.filter(v=>v.discount>0).length;
    }
    getCategories(): string[] {
        return [...new Set(this.products.map(v=>v.category))];
   
    }
    getProductsByCategory(category: string): Product[] {
        return this.products.filter(v => v.category === category);
    
    }
    getDiscountedProducts(): Product[] {
    return this.products.filter(v=>v.discount>0);
    }
    getFinalPrice(product: Product): number {
    return product.price-(product.price*product.discount/100);
    }
    addProduct(product: Product): void {
      this.products.push(product);
    }
    deleteProduct(id: number):void{
    this.products=this.products.filter(p=>p.id!==id);
    }


}
