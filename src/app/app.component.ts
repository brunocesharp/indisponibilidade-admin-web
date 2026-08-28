import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { TceHttpLoadingService } from '@tce/tce-http';
import { PrimeNG } from 'primeng/config';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { PrimeNgTranslations } from '../assets/i18n/comum/primeNg';
import { Translate } from '../assets/i18n/translate';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ConfirmDialogModule, ToastModule],
  templateUrl: './app.component.html',
})
export class App implements OnInit {
  private changeDetectorRef = inject(ChangeDetectorRef);
  private tceHttpLoadingService = inject(TceHttpLoadingService);
  private translateService = inject(TranslateService);
  private primeNG = inject(PrimeNG);
  public exibirloading = false;
  ngOnInit(): void {
    this.loading();
    this.configuracaoTranslate();
  }
  public loading(): void {
    this.tceHttpLoadingService.getLoad().subscribe((load) => {
      this.exibirloading = load;
      this.changeDetectorRef.detectChanges();
    });
  }
  private configuracaoTranslate(): void {
    this.translateService.setTranslation('pt-Br', Translate);
    this.translateService.use('pt-Br');
    this.primeNG.setTranslation(PrimeNgTranslations.primeng);
  }
}
 