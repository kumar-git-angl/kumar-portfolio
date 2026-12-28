import { Component, computed, input, signal } from '@angular/core';
import { SkillGroup } from '../models/portfolio.model';

@Component({
  imports: [],
  selector: 'app-skills-component',
  styleUrl: './skills-component.css',
  templateUrl: './skills-component.html',
})
export class SkillsComponent {
  skillGroups = input.required<SkillGroup[]>();
  searchQuery = signal('');

  filteredSkills = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    if (!query) return this.skillGroups();

    return this.skillGroups()
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => item.name.toLowerCase().includes(query)),
      }))
      .filter((group) => group.items.length > 0);
  });

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchQuery.set(value);
  }
}
