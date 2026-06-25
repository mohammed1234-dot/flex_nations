import { Component, NgModule, OnInit } from '@angular/core';
import { DataService } from '../shared/data.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, CommonModule,RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {

  products: any[] = [];
  cartProducts:any=JSON.parse(localStorage.getItem('cartItems') || '[]')
  
  constructor(private dataservice: DataService) {}

  ngOnInit(): void {
    this.products = this.dataservice.getproduct();
    for (let i = 0; i <= 20; i++) {
      // console.log(this.products[i]);
    }
  }

  addToCart(id:any) {
    this.cartProducts.push(this.products[id])
    localStorage.setItem('cartItems',JSON.stringify(this.cartProducts))
  }
}
