import { Component, input } from '@angular/core';
import { ExperienceItem } from '../models/portfolio.model';

@Component({
  imports: [],
  selector: 'app-experience-component',
  styleUrl: './experience-component.css',
  templateUrl: './experience-component.html',
})
export class ExperienceComponent {
  experiences = input.required<ExperienceItem[]>();
}
