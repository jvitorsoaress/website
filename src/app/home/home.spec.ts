import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Home } from './home';
import { LanguageService } from '../language.service';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should start the hero with its main content, without the profile presentation', () => {
    const hero = fixture.nativeElement.querySelector('.hero-content');

    expect(hero.querySelector('.hero-author')).toBeNull();
    expect(hero.querySelector('h1')).not.toBeNull();
  });

  it('should introduce the author by name in the active language', () => {
    const languageService = TestBed.inject(LanguageService);
    languageService.setLanguage('en');
    fixture.detectChanges();
    const intro = () => fixture.nativeElement.querySelector('.hero-intro').textContent;
    expect(intro()).toContain("Hi, I'm João Vitor Soares");

    languageService.setLanguage('pt-BR');
    fixture.detectChanges();
    expect(intro()).toContain('Olá, eu sou o João Vitor Soares');
  });

  it('should link to the English CV when English is active', () => {
    TestBed.inject(LanguageService).setLanguage('en');
    fixture.detectChanges();

    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('.cv-link');
    expect(new URL(link.href).pathname).toBe('/cv/Joao_Vitor_Software_Engineer_CV_EN.pdf');
    expect(link.download).toBe('Joao_Vitor_Software_Engineer_CV_EN.pdf');
    expect(link.textContent).toContain('View CV');
  });

  it('should update the CV link when Portuguese is active', () => {
    const languageService = TestBed.inject(LanguageService);
    languageService.setLanguage('en');
    fixture.detectChanges();
    languageService.setLanguage('pt-BR');
    fixture.detectChanges();

    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('.cv-link');
    expect(new URL(link.href).pathname).toBe('/cv/Joao_Vitor_Software_Engineer_CV_PT-BR.pdf');
    expect(link.download).toBe('Joao_Vitor_Software_Engineer_CV_PT-BR.pdf');
    expect(link.textContent).toContain('Ver currículo');
  });
});
