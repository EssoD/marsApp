export interface marsWeatherData {
  sol_keys: string[];
  [key: string]: any; 
}
export interface solData {
    sol_keys: [],
    sol: [],
    temperature: { avg: number; min: number; max: number };
    atmosphTemp: { avg: number };
    highWindSpeed: { avg: number };
    first_UTC: string;
    season: string;
  windDir: {
    most_common: {
      compass_point: string;
      compass_degrees: number;
      compass_right: number;
      compass_up: number;
      ct: number;
    }
//   sol_keys: []

} 



}
