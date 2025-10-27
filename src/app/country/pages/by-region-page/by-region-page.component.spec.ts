import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import ByRegionPageComponent from './by-region-page.component';
import { Country } from '../../interfaces/country.interface';
import { CountryService } from '../../services/country.service';
import { Region } from '../../interfaces/region.interface';


describe('ByRegionPageComponent', () => {
  let component: ByRegionPageComponent;
  let countryServiceSpy: jasmine.SpyObj<CountryService>;

  const mockCountries: Country[] = [
    { name: 'Spain', cca2: 'ES', region: 'Europe' } as Country,
    { name: 'France', cca2: 'FR', region: 'Europe' } as Country,
  ];

  beforeEach(() => {
    const spy = jasmine.createSpyObj('CountryService', ['searchByRegion']);

    TestBed.configureTestingModule({
      providers: [
        ByRegionPageComponent,
        { provide: CountryService, useValue: spy }
      ],
    });

    component = TestBed.inject(ByRegionPageComponent);
    countryServiceSpy = TestBed.inject(CountryService) as jasmine.SpyObj<CountryService>;
  });

  it('debería crearse correctamente', () => {
    expect(component).toBeTruthy();
    expect(component.dataTable()).toEqual([]);
    expect(component.selectedRegion).toBeNull();
    expect(component.isLoading).toBeFalse();
    expect(component.isEmpthy).toBeFalse();
    expect(component.errorMessage).toBe('');
  });

  it('debería cargar países cuando getRegion obtiene resultados', () => {
    countryServiceSpy.searchByRegion.and.returnValue(of(mockCountries));

    component.getRegion('Europe' as Region);

    expect(component.isLoading).toBeFalse();
    expect(component.isEmpthy).toBeFalse();
    expect(component.dataTable()).toEqual(mockCountries);
    expect(component.errorMessage).toBe('');
    expect(component.selectedRegion).toBe('Europe');
  });

  it('debería marcar isEmpthy en true cuando no hay países', () => {
    countryServiceSpy.searchByRegion.and.returnValue(of([]));

    component.getRegion('Africa' as Region);

    expect(component.isLoading).toBeFalse();
    expect(component.isEmpthy).toBeTrue();
    expect(component.dataTable()).toEqual([]);
    expect(component.errorMessage).toBe('');
    expect(component.selectedRegion).toBe('Africa');
  });

  it('debería manejar errores correctamente', () => {
    countryServiceSpy.searchByRegion.and.returnValue(throwError(() => 'Error de servidor'));

    component.getRegion('Asia' as Region);

    expect(component.isLoading).toBeFalse();
    expect(component.isEmpthy).toBeFalse();
    expect(component.dataTable()).toEqual([]);
    expect(component.errorMessage).toBe('Error de servidor');
    expect(component.selectedRegion).toBe('Asia');
  });
});
