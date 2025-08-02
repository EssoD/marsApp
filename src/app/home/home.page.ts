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
    // this.loadMarsWeather()
    this.weatherService.getMarsWeather().subscribe({
      next: data => {
        console.log('mars weather data', data);
      },
      error: err => {
        console.error('error', err);
      }
    });
  }
    
  // loadMarsWeather() {
  //   this.weatherService.getMarsWeather().subscribe(
  //     (data) => {
  //     this.marsWeather = data;

  //     // If data is an array, you cannot access sol_keys directly.
  //     // If you expect sol_keys, ensure your service returns the correct object.
  //     // Example: If data[0] contains sol_keys:
  //     // const sol = data[0]?.sol_keys;

  //     // Or remove this line if sol_keys is not needed or not present
  //    const sol = data[0].sol_keys;
  //   },
  //   (error) => {
  //     console.log('error loading mars weather data');
  //   }
  // )
      
  // }


}
