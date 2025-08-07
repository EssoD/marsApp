import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { MarsWeatherService } from '../service/mars-weather.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
    selector: 'app-home',
    templateUrl: 'home.page.html',
    styleUrls: ['home.page.scss'],
    imports: [
      IonicModule,
      CommonModule,
      FormsModule
     
    ],
    standalone: true,
})
export class HomePage {
   marsWeather: any[] = [];
   useFahrenheit: boolean = false;
   displayTemp: any[] = [];

  constructor(private weatherService: MarsWeatherService) {}

   ngOnInit() {
    this.loadMarsWeather();
  
  }
    
  loadMarsWeather() {
      this.weatherService.getCachedData().subscribe({
      next: data => {
      this.marsWeather = data;
      },
      error: err => {
        console.error('error', err);
      }
    });
   
  }

  convertTemperature(celsius: number): number{
    return (celsius * 9) / 5 + 32;
  }

  getTempConversion(celsius: number): number {
    return this.useFahrenheit ? this.convertTemperature(celsius) : celsius;
  }

  toggleSwitch(){
    this.useFahrenheit = !this.useFahrenheit;
    this.updateTemp();
  }

  updateTemp(){
    this.displayTemp = this.marsWeather.map(sol=> {
      const temp = sol.temperature.avg != null ? this.useFahrenheit 
      ? this.convertTemperature(sol.temperature.avg) : sol.temperature.avg : null;

      return {
      sol: sol.sol,
      temperature: temp != null ? `${Math.round(temp)}° ${this.useFahrenheit ? 'F' : 'C'}` : 'N/A',
      wind: sol.highWindSpeed.avg != null ? `${sol.highWindSpeed.avg} m/s` : 'N/A',
      pressure: sol.atmosphTemp.avg != null ? `${sol.atmosphTemp.avg} Pa` : 'N/A'
      }

    })
  }




}
