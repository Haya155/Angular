import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
storeName: string = "ElectroShop";
welcomeMessage: string = "Welcome to ElectroShop";
storeDescription: string = "Your favorite electronics store";
offer: string = "Get 20% off selected products";

}
