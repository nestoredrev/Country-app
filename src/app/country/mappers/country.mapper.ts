import type { Country } from "../interfaces/country.interface";
import type { CountryResponse } from "../interfaces/countryResponse.interface";

export class CountryMapper {


    static mapCountryResponseToCounty( countryResponse: CountryResponse ): Country{

        return {
            cca2: countryResponse.cca2,
            capital: countryResponse.capital?.join(','),
            flag: countryResponse.flag,
            flagSvg: countryResponse.flags.svg,
            name: countryResponse.translations['spa'].common ?? 'No Spanish Name',
            population: countryResponse.population,
            region: countryResponse.region,
            subRegion: countryResponse.subregion
        }

    }

    static mapCountryResponseArrayToCountryArray(countries: CountryResponse[]): Country[] {
        
        //return countries.map( (country) => this.mapCountryResponseToCounty(country) )
        return countries.map ( this.mapCountryResponseToCounty );
    }



}