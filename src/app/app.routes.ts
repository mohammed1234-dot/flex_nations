import { SignInComponent } from './sign-in/sign-in.component';
import { AthletesComponent } from './athletes/athletes.component';
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ShopComponent } from './shop/shop.component';
import { AboutComponent } from './about/about.component';
import { BlogComponent } from './blog/blog.component';
import { CartComponent } from './cart/cart.component';
import { RegisterComponent } from './register/register.component';
import { LocationComponent } from './location/location.component';

export const routes: Routes = [
    {path:'', redirectTo:'home',pathMatch:'full'},
    {path:'home',component:HomeComponent},
    {path:'about',component:AboutComponent},
    {path:'athlete',component:AthletesComponent},
    {path:'Sign-in',component:SignInComponent},
    {path:'cart',component:CartComponent},
    {path:'shop',component:ShopComponent},
    {path:'register',component:RegisterComponent},
    {path:'location',component:LocationComponent},
    {path:'**',component:HomeComponent},
];
