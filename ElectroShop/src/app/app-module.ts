import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './header/header';
import { Navbar } from './navbar/navbar';
import { ProductList } from './product-list/product-list';
import { ProductDetails } from './product-details/product-details';
import { Footer } from './footer/footer';
import { FormsModule } from '@angular/forms';
import { ShoppingCart } from './shopping-cart/shopping-cart';
import { DirectivesDemo } from './directives-demo/directives-demo';
import { Home } from './home/home';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { NotFound } from './not-found/not-found';
import { AddProduct } from './add-product/add-product';

@NgModule({
  declarations: [
    App,
    Header,
    Navbar,
    ProductList,
    Footer,
    Home,
    Products,
    ProductDetails,
    Categories,
    NotFound,
    AddProduct,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule, ShoppingCart, DirectivesDemo],
  providers: [],
  bootstrap: [App],
})
export class AppModule {}
