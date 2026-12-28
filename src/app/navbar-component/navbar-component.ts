import { AfterViewInit, Component, DestroyRef, HostListener, inject, signal } from '@angular/core';
import { NavItem } from '../models/portfolio.model';
import { ThemeService } from '../services/theme-service';

@Component({
  imports: [],
  selector: 'app-navbar-component',
  styleUrl: './navbar-component.css',
  templateUrl: './navbar-component.html',
})
export class NavbarComponent implements AfterViewInit {
  readonly themeService = inject(ThemeService);
  private readonly destroyRef = inject(DestroyRef);

  readonly navItems: NavItem[] = [
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ];

  readonly activeSection = signal<string>('');
  readonly mobileMenuOpen = signal<boolean>(false);

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  selectSection(id: string): void {
    this.activeSection.set(id);
    this.mobileMenuOpen.set(false);
  }

  onBrandClick(): void {
    this.activeSection.set('');
    this.mobileMenuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.mobileMenuOpen()) {
      this.mobileMenuOpen.set(false);
    }
  }

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.activeSection.set(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      },
    );

    for (const item of this.navItems) {
      const sectionEl = document.getElementById(item.id);
      if (sectionEl) {
        observer.observe(sectionEl);
      }
    }

    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
