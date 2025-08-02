import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { marsWeatherData, solData } from '../models/weather.model';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class MarsWeatherService {
  constructor(private http: HttpClient,
  ) {}
  private apiKEY = environment.apiKEY;
  private apiURL =
    'https://api.nasa.gov/insight_weather/?api_key=DEMO_KEY&feedtype=json&ver=1.0';
 

  // getMarsWeather(): Observable<any> {

  //       return this.http.get<any>(`${this.apiURL}?api_key=${this.apiKEY}`).pipe(
  //     map(data => {
  //     return console.log(data);

  //     }),
  //     catchError(error => {
  //       console.error('Error fetching Mars weather data:', error);
  //       return throwError(()=> new Error('Failed to fetch Mars weather data.'));
  //     })
  //   );
  // }

  getMarsWeather(): Observable<solData[]> {
    return this.http
      .get<marsWeatherData>(`${this.apiURL}?api_key=${this.apiKEY}`)
      .pipe(
        map((data: any) => {
          const solKeys = data.sol_keys;
          const weatherData: solData[] = [];
          for (const sol of solKeys) {
            const solData: solData = {
              sol: sol,
              temperature: {
                avg: data[sol].AT.av,
                min: data[sol].AT.mn,
                max: data[sol].AT.mx,
              },
              first_UTC: data[sol].First_UTC,
              atmosphTemp: { avg: data[sol].PRE.av },
              highWindSpeed: { avg: data[sol].HWS.av },
              windDir: {
                most_common: {
                  compass_point: data[sol].WD.most_common.compass_point,
                  compass_degrees: data[sol].WD.most_common.compass_degrees,
                  compass_right: data[sol].WD.most_common.compass_right,
                  compass_up: data[sol].WD.most_common.compass_up,
                  ct: data[sol].WD.most_common.ct,
                },
              },
              season: data[sol].season,
              sol_keys: data[sol].sol_keys,
            };
            weatherData.push(solData);
          }
           localStorage.setItem('marsWeather', JSON.stringify(weatherData));
            return weatherData;
        }
          ),
        catchError((error) => {
          console.error('Error fetching Mars weather data:', error);
          return throwError(
            () => new Error('Failed to fetch Mars weather data.')
          );
        })
      );
  }
}
