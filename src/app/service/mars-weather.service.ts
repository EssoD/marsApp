import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { marsWeatherData, solData } from '../models/weather.model';

@Injectable({
  providedIn: 'root'
})
export class MarsWeatherService {

  constructor(private http: HttpClient) { }

  private apiURL = 'https://api.nasa.gov/insight_weather/?api_key=DEMO_KEY&feedtype=json&ver=1.0'
  private apiKEY = 'hxg0oJBRsrtPYMAi7UpO1lBmwzFZEa6Bgf6BRsTP'

  getMarsWeather(): Observable<solData[]> {
        return this.http.get<marsWeatherData>(`${this.apiURL}?api_key=${this.apiKEY}`).pipe(
      map(data => {
        const solKeys = data.sol_keys;
        const weatherData: solData[] = [];
        for (const sol of solKeys) {
          const solData: solData = {
            
            AT: {
              av: data[sol].AT.av,
              mn: data[sol].AT.mn,
              mx: data[sol].AT.mx,
            },
            PRE: { av: data[sol].PRE.av },
            HWS: { av: data[sol].HWS.av },
            Season: data[sol].Season,
            sol_keys: data[sol].sol_keys,
          };
          weatherData.push(solData);
        }
        return weatherData;
      }),
      catchError(error => {
        console.error('Error fetching Mars weather data:', error);
        return throwError('Failed to fetch Mars weather data.');
      })
    );
  }
}

