import { TestBed } from '@angular/core/testing';
import { LanguageService, Language } from './language.service';
import { ThemeService, Theme } from './theme.service';

describe('visitor preferences', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.lang = 'en';
  });

  afterEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.lang = 'en';
  });

  it('defaults to English and Light without saved preferences', () => {
    const languageService = TestBed.inject(LanguageService);
    const themeService = TestBed.inject(ThemeService);

    expect(languageService.language()).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(themeService.theme()).toBe('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  it('uses the defaults for invalid saved values without overwriting them', () => {
    localStorage.setItem('language', 'invalid');
    localStorage.setItem('theme', 'invalid');

    const languageService = TestBed.inject(LanguageService);
    const themeService = TestBed.inject(ThemeService);

    expect(languageService.language()).toBe('en');
    expect(themeService.theme()).toBe('light');
    expect(localStorage.getItem('language')).toBe('invalid');
    expect(localStorage.getItem('theme')).toBe('invalid');
  });

  const combinations: Array<{ language: Language; theme: Theme }> = [
    { language: 'en', theme: 'dark' },
    { language: 'en', theme: 'light' },
    { language: 'pt-BR', theme: 'dark' },
    { language: 'pt-BR', theme: 'light' }
  ];

  combinations.forEach(({ language, theme }) => {
    it(`restores ${language} with ${theme} theme`, () => {
      localStorage.setItem('language', language);
      localStorage.setItem('theme', theme);

      const languageService = TestBed.inject(LanguageService);
      const themeService = TestBed.inject(ThemeService);

      expect(languageService.language()).toBe(language);
      expect(languageService.t('nav.contact')).toBe(language === 'en' ? 'Contact' : 'Contato');
      expect(themeService.theme()).toBe(theme);
      expect(document.documentElement.lang).toBe(language);
      expect(document.documentElement.getAttribute('data-theme')).toBe(theme);
    });
  });

  it('persists selections made with the language and theme switchers', () => {
    const languageService = TestBed.inject(LanguageService);
    const themeService = TestBed.inject(ThemeService);

    languageService.setLanguage('pt-BR');
    themeService.toggle();

    expect(localStorage.getItem('language')).toBe('pt-BR');
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(languageService.t('nav.contact')).toBe('Contato');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });
});
