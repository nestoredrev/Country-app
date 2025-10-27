import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map, of } from 'rxjs';
import { CountryService } from '../../services/country.service';
import { NotFoundComponent } from "../../../shared/components/not-found/not-found.component";
import { LoadingComponent } from "../../../shared/components/loading/loading.component";
import { CountryInformationComponent } from "./components/country-information/country-information.component";

@Component({
  selector: 'country-page',
  imports: [NotFoundComponent, LoadingComponent, CountryInformationComponent],
  templateUrl: './country-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class CountryPageComponent {

  private countryService = inject(CountryService);

  // public countryCode = inject(ActivatedRoute).snapshot.params['code']; // no es dinamico ni reactivo el snapshot

  // !MANERA MAS LIMPIA Y MODERNA PARA OBTENER LOS PARAMETROS DE LAS URLs DINAMICAS
  // transforma un Observable a una Señal
  public countryCode = toSignal<string>(
    inject(ActivatedRoute).params.pipe(
      map( params => {
        return params['code']
      })
    )
  )

  public countryResource = rxResource({
    params: () => ({
      code: this.countryCode()
    }),
    stream: ({params}) => {
     
      if( !params.code ) return of();

      return this.countryService.searchCountryByAlphaCode( params.code ) 

    }
  })

}
