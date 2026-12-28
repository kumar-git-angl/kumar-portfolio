import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectsComponent } from './projects-component';
import { ProjectItem } from '../models/portfolio.model';

describe('ProjectsComponent', () => {
  let component: ProjectsComponent;
  let fixture: ComponentFixture<ProjectsComponent>;

  const mockProjects: ProjectItem[] = [
    {
      title: 'Full-Stack E-Commerce Web Application',
      description: 'End-to-end e-commerce platform with Angular, GraphQL, and PostgreSQL.',
      liveUrl: 'https://ecommerce-client-app-mu.vercel.app',
      techStack: ['Angular', 'TypeScript', 'GraphQL (Apollo)', 'PostgreSQL (Neon Serverless)'],
    },
    // {
    //   title: 'Developer Portfolio',
    //   description: 'Personal portfolio built with Angular Standalone and Signals.',
    //   liveUrl: 'https://vercel.app',
    //   techStack: ['Angular', 'Signals', 'Vitest'],
    // },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('projects', mockProjects);
    fixture.detectChanges();
  });

  it('should create and render all project cards', () => {
    expect(component).toBeTruthy();

    const cards: NodeListOf<HTMLElement> = fixture.nativeElement.querySelectorAll('.project-card');
    expect(cards.length).toBe(1);
    expect(cards[0].querySelector('h3')?.textContent?.trim()).toBe(
      'Full-Stack E-Commerce Web Application',
    );
    expect(cards[0].querySelector('.desc')?.textContent?.trim()).toContain(
      'End-to-end e-commerce platform',
    );
  });

  // it('should render external live demo links with target="_blank" and rel="noopener noreferrer"', () => {
  //   const liveLinks: NodeListOf<HTMLAnchorElement> =
  //     fixture.nativeElement.querySelectorAll('.btn-live');

  //   expect(liveLinks.length).toBe(2);
  //   expect(liveLinks[0].href).toBe('https://vercel.app');
  //   expect(liveLinks[0].getAttribute('target')).toBe('_blank');
  //   expect(liveLinks[0].getAttribute('rel')).toBe('noopener noreferrer');
  // });

  it('should render highlighted tech stack tags for each project', () => {
    const firstCardTags: NodeListOf<HTMLElement> = fixture.nativeElement
      .querySelectorAll('.project-card')[0]
      .querySelectorAll('.tag.highlight');

    const tagNames = Array.from(firstCardTags).map((el) => el.textContent?.trim());
    expect(tagNames).toEqual([
      'Angular',
      'TypeScript',
      'GraphQL (Apollo)',
      'PostgreSQL (Neon Serverless)',
    ]);
  });
});
