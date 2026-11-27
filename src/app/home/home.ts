import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Contact } from '../contact/contact';
import { Services } from '../services/services';
import { Language, LanguageService } from '../language.service';
import { AsciiGlobeComponent } from '../ascii-globe/ascii-globe';
import { LatestPosts } from '../blog/latest-posts';

const cvFiles: Record<Language, { href: string; download: string }> = {
  'pt-BR': { href: 'cv/Joao_Vitor_Software_Engineer_CV_PT-BR.pdf', download: 'Joao_Vitor_Software_Engineer_CV_PT-BR.pdf' },
  en: { href: 'cv/Joao_Vitor_Software_Engineer_CV_EN.pdf', download: 'Joao_Vitor_Software_Engineer_CV_EN.pdf' }
};

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, Contact, Services, AsciiGlobeComponent, LatestPosts],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  readonly languageService = inject(LanguageService);
  showAllExperiences = false;

  get cvFile() {
    return cvFiles[this.languageService.language()];
  }

  backendTech = ['C#', 'ASP.NET Core', 'Entity Framework', 'SQL Server', 'Azure'];

  experience = [
    {
      company: 'Ambipar ESG',
      role: 'home.experience.ambipar.role',
      period: 'home.experience.ambipar.period',
      location: 'home.experience.location',
      description: 'home.experience.ambipar.description',
      technologies: ['C#', 'ASP.NET', 'SQL Server']
    },
    {
      company: 'Tecla T',
      role: 'home.experience.tecla.role',
      period: 'home.experience.tecla.period',
      location: 'home.experience.location',
      description: 'home.experience.tecla.description',
      technologies: ['C#', 'ASP.NET', 'SQL Server']
    },
    {
      company: 'Planner Identificação Inteligente',
      role: 'home.experience.planner.role',
      period: 'home.experience.planner.period',
      location: 'home.experience.planner.location',
      description: 'home.experience.planner.description',
      technologies: ['C#', '.NET', 'ASP.NET MVC', 'ASP.NET WebForms', 'Windows Forms', 'VB.NET', 'SQL Server', 'Entity Framework', 'ADO.NET', 'home.experience.support', 'home.experience.infrastructure', 'home.experience.networking', 'home.experience.serverAdministration']
    }
  ];

  get visibleExperiences() {
    return this.showAllExperiences ? this.experience : this.experience.slice(0, 1);
  }

  toggleExperiences() {
    this.showAllExperiences = !this.showAllExperiences;
  }

  education = [
    { institution: 'PUC Minas', title: 'home.education.puc.title', period: 'home.education.puc.period' },
    { institution: 'UniCesumar', title: 'home.education.unicesumar.title', period: 'home.education.unicesumar.period' }
  ];

  certifications = [
    { title: 'Microsoft Certified: Security, Compliance, and Identity Fundamentals', issuer: 'Microsoft', detail: 'home.certifications.security' },
    { title: 'Microsoft Certified: Azure Fundamentals', issuer: 'Microsoft', detail: 'home.certifications.azure' },
    { title: 'EF SET English Certificate', issuer: 'EF SET', detail: 'home.certifications.efset' }
  ];

  goToContact() {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}
