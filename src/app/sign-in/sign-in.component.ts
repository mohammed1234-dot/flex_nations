import { CommonModule } from '@angular/common';
import { Component, NgModule } from '@angular/core';
import { DataService } from '../shared/data.service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [FormsModule,RouterLink,CommonModule],
  templateUrl: './sign-in.component.html',
  styleUrl: './sign-in.component.css'
})
export class SignInComponent {
 email: string = '';
  password: any = '';
  errorMessage: string = '';

  constructor(private dataService: DataService, private router: Router) {}

  
  onSubmit() {
    if (this.dataService.login(this.email, this.password)) {
      
      this.router.navigate(['/cart']);
      alert('welcome to our website ya basha')
    } else {

      this.errorMessage = 'Invalid email or password. Please try again.';
    }
  }
  registeredUsers: string[] = [];

}
