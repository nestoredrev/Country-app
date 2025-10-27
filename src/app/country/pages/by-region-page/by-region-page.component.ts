import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { Region } from '../../interfaces/region.interface';
import { CountryService } from '../../services/country.service';
import { Country } from '../../interfaces/country.interface';

@Component({
  selector: 'by-region-page',
  imports: [CountryListComponent],
  templateUrl: './by-region-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ByRegionPageComponent {
  public dataTable = signal<Country[]>([]);
  private countryService = inject(CountryService);
  public activatedRoute = inject(ActivatedRoute);
  public router = inject(Router);
  public queryParam = this.activatedRoute.snapshot.queryParamMap.get('region') ?? '';

  public regions: Region[] = [
    'Africa',
    'Americas',
    'Asia',
    'Europe',
    'Oceania',
    'Antarctic',
  ];

  public selectedRegion: string | null = null;
  public isLoading:boolean = false;
  public isEmpthy:boolean = false;
  public errorMessage: string = '';


  selectRegion(region: Region){

    if ( this.isLoading ) return;
    this.isLoading = true;

    this.selectedRegion = region;
    this.isEmpthy = false;
    this.dataTable.set([]);
    this.errorMessage = '';
    this.countryService.searchByRegion( region ).subscribe({
      next: ( countrines ) => {
        this.isLoading = false;
        if( countrines.length === 0 ){
          this.isEmpthy = true;
        }else{
          this.dataTable.set(countrines);
        }
      },
      error: ( error ) => {
        this.dataTable.set([]);
        this.isLoading = false;
        this.errorMessage = error;

      }
    })
  }

}
