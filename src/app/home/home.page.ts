import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common'; // 👈 IMPORTANTE

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule] // 👈 AQUI TAMBIÉN
})
export class HomePage {

  productos = [
    { imagen: 'assets/img/img1.webp' },
    { imagen: 'assets/img/nautica.webp' }
  ];

  constructor() {}

}