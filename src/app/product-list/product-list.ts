import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  imports: [ RouterModule, CommonModule ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList {
  product = [
    {id: 1, name: "Laptop", price:50000, stock:1},
    {id: 2, name: "Iphone", price:25000, stock:0},
    {id: 3, name: "Headphone", price:2000, stock:1},
    {id: 4, name: "Camera", price:10000, stock:1},
    {id: 5, name: "Headphone", price:100000, stock:0}
  ];
  if (stock = 0) {

  }
}
