import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay, map, Observable, of, tap, throwError } from 'rxjs';
import type { CountryResponse } from '../interfaces/countryResponse.interface';
import type { Country } from '../interfaces/country.interface';
import { CountryMapper } from '../mappers/country.mapper';


const API_URL = 'https://restcountries.com/v3.1';

@Injectable({
  providedIn: 'root'
})
export class CountryService {

  private http = inject(HttpClient);
  private queryCacheCapital = new Map<string, Country[]>();  // Record clave y valor como objeto {}
  private queryCacheCountry = new Map<string, Country[]>();
  private queryCacheRegion = new Map<string, Country[]>(); 

  public searchByCapital( query:string ): Observable<Country[]> {
    
    const q = query.toLowerCase();

    if(this.queryCacheCapital.has(q)){
      return of(this.queryCacheCapital.get(q) ?? []);
    }    

    return this.http.get<CountryResponse[]>(`${API_URL}/capital/${q}`)
    .pipe(
      map( countries => {
        return CountryMapper.mapCountryResponseArrayToCountryArray( countries )
      }),
      tap( countries => {
        this.queryCacheCapital.set(q,countries);
      }),
      catchError (error => {
        return throwError( () => new Error(`No se pudo obtener paises con el valor: ${q}`) )
      })
    )

  }

  public searchByCountry( query:string ):Observable<Country[]>{

    const q = query.toLowerCase();

    if( this.queryCacheCountry.has(q) ){
      return of(this.queryCacheCountry.get(q) ?? []);
    }

    return this.http.get<CountryResponse[]>(`${API_URL}/name/${q}`)
    .pipe(
      map( countries => {
        return CountryMapper.mapCountryResponseArrayToCountryArray( countries )
      }),
      tap( countries => {
        this.queryCacheCountry.set( q, countries );
      }),
      catchError (error => {
        return throwError( () => new Error(`No se pudo obtener paises con el valor: ${q}`) )
      })
    )

  }

  public searchCountryByAlphaCode( code:string ):Observable<Country | undefined>{

    return this.http.get<CountryResponse[]>(`${API_URL}/alpha/${code}`)
    .pipe(
      delay(1500),
      map( resp => {
        return CountryMapper.mapCountryResponseArrayToCountryArray( resp )
      }),
      map( countries => countries.at(0) ),
      catchError (error => {
        return throwError( () => new Error(`No se pudo obtener paises con el código: ${code}`) )
      })
    )

  }

  public searchByRegion( region:string ):Observable<Country[]>{

    const q = region.toLowerCase();

    if(this.queryCacheRegion.has(q)){
      return of(this.queryCacheRegion.get(q) ?? []);
    }    

    return this.http.get<CountryResponse[]>(`${API_URL}/region/${q}`).pipe(
      map( countries => {
        return CountryMapper.mapCountryResponseArrayToCountryArray( countries )
      }),
      tap( countries => {
        this.queryCacheRegion.set(q, countries);
      }),
      delay(2000),
      catchError( error => {
        return throwError( () => new Error( error ) )
      })
    )

  }

}
