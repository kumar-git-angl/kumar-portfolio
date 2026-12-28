import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExperienceComponent } from './experience-component';
import { ExperienceItem } from '../models/portfolio.model';

describe('ExperienceComponent', () => {
  let component: ExperienceComponent;
  let fixture: ComponentFixture<ExperienceComponent>;

  const mockExperiences: ExperienceItem[] = [
    {
      role: 'Software Developer',
      company: 'CGI',
      location: 'Hyderabad, Telangana',
      period: 'Mar 2024 – Present',
      project: 'KTLO (PNC Bank – Financial Services Application)',
      achievements: [
        'Engineered responsive web interfaces using Angular 16+, NgRx, and RxJS.',
        'Raised Jasmine unit test coverage from 65% to 88%.',
      ],
    },
    {
      role: 'Software Engineer',
      company: 'OneTrust',
      location: 'Bengaluru, Karnataka',
      period: 'Oct 2020 – Sep 2023',
      project: 'IT & Security Risk Management Product Suite',
      achievements: ['Reduced application bundle size by 20% and accelerated page-load speed.'],
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExperienceComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ExperienceComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('experiences', mockExperiences);
    fixture.detectChanges();
  });

  it('should create and render all experience cards', () => {
    expect(component).toBeTruthy();

    const cards: NodeListOf<HTMLElement> = fixture.nativeElement.querySelectorAll('.exp-card');
    expect(cards.length).toBe(2);
  });

  it('should display role, company, location, period, and project details accurately', () => {
    const firstCard: HTMLElement = fixture.nativeElement.querySelectorAll('.exp-card')[0];

    expect(firstCard.querySelector('.exp-role')?.textContent?.trim()).toBe('Software Developer');
    expect(firstCard.querySelector('.exp-company')?.textContent?.trim()).toBe(
      'CGI • Hyderabad, Telangana',
    );
    expect(firstCard.querySelector('.exp-meta')?.textContent?.trim()).toBe('Mar 2024 – Present');
    expect(firstCard.querySelector('.exp-project')?.textContent?.trim()).toBe(
      'Project: KTLO (PNC Bank – Financial Services Application)',
    );
  });

  it('should render all achievement bullet points for each role', () => {
    const cards: NodeListOf<HTMLElement> = fixture.nativeElement.querySelectorAll('.exp-card');

    const firstCardBullets = cards[0].querySelectorAll('.exp-list li');
    expect(firstCardBullets.length).toBe(2);
    expect(firstCardBullets[1].textContent).toContain('65% to 88%');

    const secondCardBullets = cards[1].querySelectorAll('.exp-list li');
    expect(secondCardBullets.length).toBe(1);
    expect(secondCardBullets[0].textContent).toContain('20%');
  });

  it('should handle an empty experiences list gracefully', () => {
    fixture.componentRef.setInput('experiences', []);
    fixture.detectChanges();

    const cards = fixture.nativeElement.querySelectorAll('.exp-card');
    expect(cards.length).toBe(0);
  });
});
