import { Component } from '@angular/core';
import { TceFooterComponent, TceVersaoComponent } from '@tce/tce-components';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  imports: [TceFooterComponent, TceVersaoComponent],
})
export class FooterComponent {}
