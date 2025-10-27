import { Location } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';


@Component({
  selector: 'not-found',
  imports: [],
  templateUrl: './not-found.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundComponent {

  private location = inject(Location);

  public goBack(){
    this.location.back();
  }

}
