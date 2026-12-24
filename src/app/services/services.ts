import { Component, inject } from '@angular/core';
import { LanguageService } from '../language.service';

@Component({
  selector: 'app-services',
  standalone: true,
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class Services {
  readonly languageService = inject(LanguageService);
  readonly services = [
    { title: 'services.backendTitle', desc: 'services.backendDescription' },
    { title: 'services.modernizationTitle', desc: 'services.modernizationDescription' },
    { title: 'services.integrationsTitle', desc: 'services.integrationsDescription' }
  ];
}
