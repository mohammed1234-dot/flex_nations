import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataService } from '../shared/data.service';

@Component({
  selector: 'app-location',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './location.component.html',
  styleUrl: './location.component.css'
})
export class LocationComponent implements OnInit{
  locations:any[]=[]
constructor(private dataservice:DataService){

}
ngOnInit(): void {
  this.locations=this.dataservice.getlocations();
  for(let i=0;i<=5; i++){
    console.log(this.locations[i]);
  }
}



}
