import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProfileComponent } from './profile-component/profile-component';
import { NavbarComponent } from './navbar-component/navbar-component';
import { SkillsComponent } from './skills-component/skills-component';
import { ExperienceComponent } from './experience-component/experience-component';
import { ProjectsComponent } from './projects-component/projects-component';
import { FooterComponent } from './footer-component/footer-component';
import {
  EXPERIENCE_DATA,
  METRICS_DATA,
  PROFILE_DATA,
  PROJECTS_DATA,
  SKILLS_DATA,
} from './data/portfolio.data';
import { ContactComponent } from './contact-component/contact-component';

@Component({
  imports: [
    NavbarComponent,
    ProfileComponent,
    SkillsComponent,
    ExperienceComponent,
    ProjectsComponent,
    ContactComponent,
    FooterComponent,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('my-portfolio');
  readonly profile = PROFILE_DATA;
  readonly metrics = METRICS_DATA;
  readonly skills = SKILLS_DATA;
  readonly experiences = EXPERIENCE_DATA;
  readonly projects = PROJECTS_DATA;
}
