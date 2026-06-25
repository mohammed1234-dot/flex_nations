import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class DataService {
 
  // constructor(private http:HttpClient){

  // }
  // getProductsFromServer() {
  //   return this.http.get('http://localhost:3000/products');
  // }
   gymProducts = [
    {
      id: 1,
      name: 'Whey Protein',
      type: 'Protein',
      servings: 30,
      gramsPerServing: 25,
      price: 500,
      image: '../assets/images/1.jpg',
    },
    {
      id: 2,
      name: 'Creatine monohydrate',
      type: 'Creatine',
      servings: 60,
      gramsPerServing: 5,
      price: 300,
      image: '../assets/images/2..jpg',
    },
    {
      id: 3,
      name: 'Mass Gainer 1000',
      type: 'Mass Gainer',
      servings: 20,
      gramsPerServing: 50,
      price: 600,
      image: '../assets/images/3.jpg',
    },
    {
      id: 4,
      name: 'Isolate Protein',
      type: 'Protein',
      servings: 25,
      gramsPerServing: 30,
      price: 700,
      image: '../assets/images/4.jpg',
    },
    {
      id: 5,
      name: 'Advanced Creatine',
      type: 'Creatine',
      servings: 45,
      gramsPerServing: 4,
      price: 350,
      image: '../assets/images/5.jpg',
    },
    {
      id: 6,
      name: 'Super Mass Gainer',
      type: 'Mass Gainer',
      servings: 15,
      gramsPerServing: 60,
      price: 800,
      image: '../assets/images/6.jpg',
    },
    {
      id: 7,
      name: 'Hydrolyzed Protein',
      type: 'Protein',
      servings: 28,
      gramsPerServing: 27,
      price: 750,
      image: '../assets/images/7.jpg',
    },
    {
      id: 8,
      name: 'Micronized Creatine',
      type: 'Creatine',
      servings: 55,
      gramsPerServing: 3,
      price: 290,
      image: '../assets/images/8.jpg',
    },
    {
      id: 9,
      name: 'Extreme Mass Gainer',
      type: 'Mass Gainer',
      servings: 10,
      gramsPerServing: 80,
      price: 900,
      image: '../assets/images/9.jpg',
    },
    {
      id: 10,
      name: 'Plant-Based Protein',
      type: 'Protein',
      servings: 20,
      gramsPerServing: 20,
      price: 450,
      image: '../assets/images/10.jpg',
    },
    {
      id: 11,
      name: 'Kre-Alkalyn Creatine',
      type: 'Creatine',
      servings: 40,
      gramsPerServing: 5,
      price: 320,
      image: '../assets/images/11.jpg',
    },
    {
      id: 12,
      name: 'Elite Mass Gainer',
      type: 'Mass Gainer',
      servings: 25,
      gramsPerServing: 70,
      price: 850,
      image: '../assets/images/12.jpg',
    },
    {
      id: 13,
      name: 'Gold Standard Whey',
      type: 'Protein',
      servings: 30,
      gramsPerServing: 24,
      price: 650,
      image: '../assets/images/13.jpg',
    },
    {
      id: 14,
      name: 'Creatine HCL',
      type: 'Creatine',
      servings: 50,
      gramsPerServing: 6,
      price: 400,
      image: '../assets/images/14.jpg',
    },
    {
      id: 15,
      name: 'Mega Mass Gainer',
      type: 'Mass Gainer',
      servings: 12,
      gramsPerServing: 100,
      price: 950,
      image: '../assets/images/15.jpg',
    },
    {
      id: 16,
      name: 'Egg White Protein',
      type: 'Protein',
      servings: 18,
      gramsPerServing: 23,
      price: 550,
      image: '../assets/images/16.jpg',
    },
    {
      id: 17,
      name: 'Buffered Creatine',
      type: 'Creatine',
      servings: 35,
      gramsPerServing: 7,
      price: 370,
      image: '../assets/images/17.jpg',
    },
    {
      id: 18,
      name: 'Mass Gainer Pro',
      type: 'Mass Gainer',
      servings: 22,
      gramsPerServing: 65,
      price: 870,
      image: '../assets/images/18.jpg',
    },
    {
      id: 19,
      name: 'Casein Protein',
      type: 'Protein',
      servings: 26,
      gramsPerServing: 32,
      price: 720,
      image: '../assets/images/19.jpg',
    },
    {
      id: 20,
      name: 'Liquid Creatine',
      type: 'Creatine',
      servings: 30,
      gramsPerServing: 10,
      price: 410,
      image: '../assets/images/20.jpg',
    },
    {
      id: 21,
      name: 'Hardcore Mass Gainer',
      type: 'Mass Gainer',
      servings: 14,
      gramsPerServing: 120,
      price: 980,
      image: '../assets/images/21.jpg',
    },
    {
      id: 22,
      name: 'Soy Protein Isolate',
      type: 'Protein',
      servings: 21,
      gramsPerServing: 22,
      price: 470,
      image: '../assets/images/22.jpg',
    },
    {
      id: 23,
      name: 'Citrulline Creatine Blend',
      type: 'Creatine',
      servings: 42,
      gramsPerServing: 8,
      price: 430,
      image: '../assets/images/23.jpg',
    },
    {
      id: 24,
      name: 'Mass Gainer Ultra',
      type: 'Mass Gainer',
      servings: 19,
      gramsPerServing: 90,
      price: 920,
      image: '../assets/images/24.jpg',
    },
    {
      id: 25,
      name: 'Pea Protein',
      type: 'Protein',
      servings: 17,
      gramsPerServing: 25,
      price: 520,
      image: '../assets/images/25.jpg',
    },
    {
      id: 26,
      name: 'Basic Creatine',
      type: 'Creatine',
      servings: 48,
      gramsPerServing: 5,
      price: 300,
      image: '../assets/images/26.jpg',
    },
    {
      id: 27,
      name: 'High-Calorie Mass Gainer',
      type: 'Mass Gainer',
      servings: 16,
      gramsPerServing: 110,
      price: 890,
      image: '../assets/images/27.jpg',
    },
    {
      id: 28,
      name: 'Milk Protein Blend',
      type: 'Protein',
      servings: 32,
      gramsPerServing: 29,
      price: 710,
      image: '../assets/images/28.jpg',
    },
    {
      id: 29,
      name: 'Effervescent Creatine',
      type: 'Creatine',
      servings: 38,
      gramsPerServing: 6,
      price: 380,
      image: '../assets/images/29.jpg',
    },
    {
      id: 30,
      name: 'Massive Mass Gainer',
      type: 'Mass Gainer',
      servings: 13,
      gramsPerServing: 130,
      price: 990,
      image: '../assets/images/30.jpg',
    },
  ];

  getproduct() {
    return this.gymProducts;
  }
   users = [
    { email: 'mohammed@gmail.com', password: 'password1' },
    { email: 'Bakr@gmail.com', password: 'password2' },
    { email: 'Norhan@gmail.com', password: 'password3' },
    { email: 'salwashaban@gmail.com', password: 'password4' },
  ];
  login(email: string, password: string): boolean {
    return this.users.some(
      (user) => user.email === email && user.password === password
    );
  }
  addUser(mail:{email:string,password:string}){
    this.users.push(mail);
  }
  
 
   locations=[
      {
        name: "Downtown Gym",
        address: "123 Main Street, Downtown City, 12345",
        image: "assets/images/loc1.jpg",
        phone: "+1 555-123-4567",
        description: "Located in the heart of downtown, this gym offers top-notch equipment and personal training.",
      },
      {
        name: "Eastside Fitness",
        address: "456 East Avenue, Eastside Town, 67890",
        image: "assets/images/loc2.jpg",
        phone: "+1 555-987-6543",
        description: "A modern fitness center with 24/7 access and specialized classes for all levels.",
      },
      {
        name: "Westend Workout",
        address: "789 West Boulevard, Westend City, 11223",
        image: "assets/images/loc3.jpg",
        phone: "+1 555-654-3210",
        description: "Enjoy a variety of group classes, cardio equipment, and strength training options.",
      },
      {
        name: "Southside Strength",
        address: "321 South Street, Southside Town, 44556",
        image: "assets/images/loc4.jpg",
        phone: "+1 555-567-8901",
        description: "Specializing in strength training and powerlifting, with expert trainers on-site.",
      },
      {
        name: "North Peak Gym",
        address: "234 North Avenue, North Peak City, 77889",
        image: "assets/images/loc4.jpg",
        phone: "+1 555-890-1234",
        description: "A spacious facility offering yoga, pilates, and high-intensity interval training.",
      },
      {
        name: "North Peak Gym",
        address: "234 North Avenue, North Peak City, 77889",
        image: "assets/images/loc4.jpg",
        phone: "+1 555-890-1234",
        description: "A spacious facility offering yoga, pilates, and high-intensity interval training.",
      }
    ];
   photos=[
  {id: 1, image:"../assets/images/ath1.jpg",names:"Amy nagaty"},
  {id: 2, image:"../assets/images/ath2.jpg",names:"coach Yehia"},
  {id: 3,image:"../assets/images/ath3.jpg", names:"Marc solly"},
  {id: 4,image:"../assets/images/ath-4.jpg",names:"lucas mora"},
  {id: 5,image:"../assets/images/ath-5.jpg",names:"Informa"},
  {id: 6,image:"../assets/images/ath-6.jpg",names:"Adel elhadedy"},
  {id: 7,image:"../assets/images/ath-7.jpg",names:" arnold"},
  {id: 8,image:"../assets/images/ath8.jpg",names:"kareem ezz"},
  {id: 9,image:"../assets/images/ath9.jpg",names:"micah richard"},
  {id: 10,image:"../assets/images/ath10.jpg",names:"carrick"},
  {id: 11,image:"../assets/images/ath11.jpg",names:"turbo "},
  {id: 12,image:"../assets/images/ath12.jpg",names:"ibrahim fayek"},
  {id: 13,image:"../assets/images/ath13.jpg",names:"maken"},
  {id: 14,image:"../assets/images/ath14.jpg",names:"Aly zain"}, 
  {id: 14,image:"../assets/images/ath15.jpg",names:"john innov"}, 
   ]
  getPhotos(){
    return this.photos;
  }
  
  getlocations(){
    return this.locations;
  }
  counter:any;
  setCounter(c:any){
    this.counter=c;
  }
  
}
