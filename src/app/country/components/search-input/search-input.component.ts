import { ChangeDetectionStrategy, Component, effect, input, linkedSignal, output, signal } from '@angular/core';

@Component({
  selector: 'country-search-input',
  imports: [],
  templateUrl: './search-input.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchInputComponent {

  readonly searchValue = output<string>();
  readonly placeholder = input<string>();
  readonly initialValue = input<string>();

  // linkedSignal se utiliza cuando se requiere inicializar una señal con algun proceso computacional
  readonly inputValue = linkedSignal<string>( () => this.initialValue() ?? '' );

  onSearch( value:string ){
    if( !value ) return;
    this.searchValue.emit(value);
  }


  deBounceEffect = effect((onCleanup) => {

    const value = this.inputValue();

    const timeout = setTimeout(() => {
      this.searchValue.emit(value);
    }, 500);

    onCleanup(() =>{ // se ejecuta cada vez que el efecto se vaya a limpiar: cuando se vaya a destruir el componente o cuando el efecto se vuelva a disparar
      clearTimeout(timeout);
    })

  })



}
