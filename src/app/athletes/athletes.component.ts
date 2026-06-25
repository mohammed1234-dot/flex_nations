import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataService } from '../shared/data.service';

@Component({
  selector: 'app-athletes',
  standalone: true,
  imports: [FormsModule,CommonModule] ,
  templateUrl: './athletes.component.html',
  styleUrl: './athletes.component.css'
})
export class AthletesComponent implements OnInit{
  photos:any[]=[]
  constructor(private dataservice: DataService) {}

  ngOnInit(): void {
    this.photos = this.dataservice.getPhotos();
    for (let i = 0; i <= 20; i++) {
      console.log(this.photos[i]);
    }
  }



}
