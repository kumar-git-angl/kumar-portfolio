import { Component, input } from '@angular/core';
import { ProjectItem } from '../models/portfolio.model';

@Component({
  imports: [],
  selector: 'app-projects-component',
  styleUrl: './projects-component.css',
  templateUrl: './projects-component.html',
})
export class ProjectsComponent {
  projects = input.required<ProjectItem[]>();
}
