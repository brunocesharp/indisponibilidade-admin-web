import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { TceHttpLoadingService } from '@tce/tce-http';
import { PrimeNG } from 'primeng/config';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { PrimeNgTranslations } from '../assets/i18n/common/primeNg';
import { Translate } from '../assets/i18n/translate';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ConfirmDialogModule, ToastModule],
  templateUrl: './app.component.html',
})
export class App implements OnInit {
  private readonly changeDetectorRef = inject(ChangeDetectorRef);
  private readonly tceHttpLoadingService = inject(TceHttpLoadingService);
  private readonly translateService = inject(TranslateService);
  private readonly primeNG = inject(PrimeNG);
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
