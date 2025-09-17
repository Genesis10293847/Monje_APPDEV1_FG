import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [ CommonModule, RouterModule ],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {
  productId: number | null = null;
  product: any = null;

  products = [
    {id: 1, name: "Laptop", price:50000, stock:1},
    {id: 2, name: "Iphone", price:25000, stock:0},
    {id: 3, name: "Headphone", price:2000, stock:1},
    {id: 4, name: "Camera", price:10000, stock:1},
    {id: 5, name: "Headphone", price:100000, stock:0}
  ];

    constructor(private route: ActivatedRoute) {}
  ngOnInit() {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.products.find(p => p.id === this.productId);
  }
}
