export interface marsWeatherData {
  sol_keys: string[];
  [key: string]: any; 
}
export interface solData {
  AT: { av: number; mn: number; mx: number };
  PRE: { av: number };
  HWS: { av: number };
  Season: string;
  sol_keys: []

}
