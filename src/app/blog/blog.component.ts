import { Component } from '@angular/core';
import { DataService } from '../shared/data.service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css']
})
export class BlogComponent {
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
