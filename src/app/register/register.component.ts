import { routes } from './../app.routes';
import { Router } from '@angular/router';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { DataService } from '../shared/data.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent {
  constructor(private dataService:DataService , private routr:Router){};
  user:any={email:'',password:'',firstName:'',secondName:''};
  
  setEmail(email:string,password:any,confirmPassword:any,firstName:string,secondName:string ){
    const emailPattern = /^[^@]+@[^@]+\.[a-zA-Z]{2,}$/;
    if(password!=confirmPassword){
      alert('passwords do not match');
      return;
    }
    if(firstName==''){
      alert('you need to fill all of the information');
      return;
    }
    if(secondName==''){
      alert('you need to fill all of the information');
      return;
    }
    if (!emailPattern.test(email)) {  
      alert('Please enter a valid email address');
      return;
    }
    if(password==' '){
      alert("you need to fill all of the information");
      return;
    }
    this.user.email=email;
    this.user.password=password;
    this.onsubmit();
  }
  onsubmit(){
    this.dataService.addUser(this.user);
    this.user={email:'',password:''};
    alert('user been added')
    this.routr.navigate(['/Sign-in'])
  }
  }

  
 

