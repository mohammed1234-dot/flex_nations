import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterModule } from '@angular/router';
import { BlogComponent } from '../blog/blog.component';
import { routes } from '../app.routes';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink,RouterModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {

}
