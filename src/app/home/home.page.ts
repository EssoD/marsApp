import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { MarsWeatherService } from '../service/mars-weather.service';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-home',
    templateUrl: 'home.page.html',
    styleUrls: ['home.page.scss'],
    imports: [
      IonicModule,
      CommonModule
    ],
    standalone: true,
})
export class HomePage {
   marsWeather: any[] = [];

  constructor(private weatherService: MarsWeatherService) {}

   ngOnInit() {
    // this.loadMarsWeather();
  
  }
    
  loadMarsWeather() {
      this.weatherService.getCachedData().subscribe({
      next: data => {
        console.log('mars weather data', data);
      },
      error: err => {
        console.error('error', err);
      }
    });
   
  }


}
