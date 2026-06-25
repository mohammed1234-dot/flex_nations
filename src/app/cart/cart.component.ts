import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { DataService } from '../shared/data.service';
@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartProducts: any[] = [];
  totalPrice: number = 0;
  inputTotalPrice: number = 0; 
  
  constructor(private http:HttpClient){}
  ngOnInit(): void {
    this.cartProducts = JSON.parse(localStorage.getItem('cartItems') || '[]');
    this.cartProducts.forEach(product => {
      if (!product.quantity) {
        product.quantity = 1; 
      }
    });
    this.updateTotal();
  }

  clearCart(): void {
    localStorage.removeItem('cartItems');
    this.cartProducts = [];
    this.updateTotal();
    this.inputTotalPrice=0;
   
  }

  deleteItems(ind: number): void {
    this.cartProducts.splice(ind, 1);
    localStorage.setItem('cartItems', JSON.stringify(this.cartProducts));
    this.updateTotal();
    this.inputTotalPrice = this.cartProducts.reduce((minus, product) => {
      return minus + product.price * product.quantity;
    }, 0);
    console.log('Total price is:', this.inputTotalPrice,'$');
  }
  onQuantityChange(product: any): void {
    if (product.quantity < 1) {
      product.quantity = 1; // Ensure quantity is at least 1
    }
    localStorage.setItem('cartItems', JSON.stringify(this.cartProducts));
    this.updateTotal();
  }
  validateQuantity(product: any): void {
    if (product.quantity < 1) {
      product.quantity = 1; 
    }
    localStorage.setItem('cartItems', JSON.stringify(this.cartProducts));
    this.updateTotal();
  }

  checkout(): void {
    this.inputTotalPrice = this.cartProducts.reduce((sum, product) => {
      return sum + product.price * product.quantity;
    }, 0);
    console.log('Total price is:', this.inputTotalPrice,'$');
    if(this.cartProducts.length==0){
alert('your cart is empty ya m3lm');
return;
    }
    
  }

  updateTotal(): void {
    this.totalPrice = this.cartProducts.reduce((sum, product) => {
      return sum + product.price * product.quantity;
},0);
}


}