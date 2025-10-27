import { ChangeDetectionStrategy, Component, inject, linkedSignal, resource, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { firstValueFrom, of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { SearchInputComponent } from "../../components/search-input/search-input.component";
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { CountryService } from '../../services/country.service';

@Component({
  selector: 'by-country-page',
  imports: [SearchInputComponent, CountryListComponent],
  templateUrl: './by-country-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ByCountryPageComponent {

  public countryService = inject(CountryService);
  public activatedRoute = inject(ActivatedRoute);
  public router = inject(Router);
  public queryParam = this.activatedRoute.snapshot.queryParamMap.get('query') ?? '';
  

  //!Resource es otro metodo para la llamada de los servios pero de momento esta en modo experimental introducido en la version 18
  //! y trabaja con promesas si o si
  //! https://angular.dev/guide/signals/resource
  //!El servicio se vuelva a llamar automaticamente cuando el valor de la señal cambie
  public query = linkedSignal<string>( () => this.queryParam );

  // !rxResource devuelve un Observable
  public countryResource = rxResource({
    params: () => ({ query: this.query() }),
    stream: ({params}) => {

      if( !params.query ) return of([]);

      this.router.navigate(['/country/by-country'],{
        // aqui se pueden añadir todos los queryparamets que sean necesarias
        queryParams:{
          query: params.query,
          //nombre: 'Nestor',
          //apellido: 'Edrev'
        }
      })

      return this.countryService.searchByCountry(params.query) 

    }
  })

  // !Resource con promesas
  // public countryResource = resource({
  //   params: () => ({ query: this.query() }),
  //   loader: async ({params}) => {

  //     if( !params.query ) return [];

  //     return await firstValueFrom( this.countryService.searchByCountry(params.query) ) //firstValueFrom observable a promesa

  //   }
  // })

}
