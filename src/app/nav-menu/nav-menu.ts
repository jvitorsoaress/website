import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ThemeService } from '../theme.service';
import { Language, LanguageService } from '../language.service';

@Component({
  selector: 'app-nav-menu',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './nav-menu.html',
  styleUrl: './nav-menu.css'
})
export class NavMenu {
  readonly themeService = inject(ThemeService);
  readonly languageService = inject(LanguageService);

  isExpanded = false;

  collapse() {
    this.isExpanded = false;
  }

  toggle() {
    this.isExpanded = !this.isExpanded;
  }

  setLanguage(language: Language) {
    this.languageService.setLanguage(language);
  }
}
