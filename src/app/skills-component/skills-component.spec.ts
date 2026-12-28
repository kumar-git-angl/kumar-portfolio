import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkillsComponent } from './skills-component';
import { SkillGroup } from '../models/portfolio.model';

describe('SkillsComponent', () => {
  let component: SkillsComponent;
  let fixture: ComponentFixture<SkillsComponent>;

  const mockSkillGroups: SkillGroup[] = [
    {
      category: 'Frontend Frameworks & State',
      items: [
        { name: 'Angular (v7–v22)', highlight: true },
        { name: 'RxJS', highlight: true },
        { name: 'Angular Material' },
      ],
    },
    {
      category: 'Testing, DevOps & Databases',
      items: [{ name: 'Jasmine Framework' }, { name: 'Docker' }, { name: 'Vercel' }],
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SkillsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('skillGroups', mockSkillGroups);
    fixture.detectChanges();
  });

  it('should create the component and render all skill categories and tags initially', () => {
    expect(component).toBeTruthy();

    const categories: NodeListOf<HTMLElement> =
      fixture.nativeElement.querySelectorAll('.skill-category');
    expect(categories.length).toBe(2);
    expect(categories[0].querySelector('h3')?.textContent?.trim()).toBe(
      'Frontend Frameworks & State',
    );
    expect(categories[1].querySelector('h3')?.textContent?.trim()).toBe(
      'Testing, DevOps & Databases',
    );

    const tags: NodeListOf<HTMLElement> = fixture.nativeElement.querySelectorAll('.tag');
    expect(tags.length).toBe(6);
  });

  it('should apply the highlight class only to highlighted skills', () => {
    const highlightedTags: NodeListOf<HTMLElement> =
      fixture.nativeElement.querySelectorAll('.tag.highlight');
    const highlightedNames = Array.from(highlightedTags).map((el) => el.textContent?.trim());

    expect(highlightedNames).toEqual(['Angular (v7–v22)', 'RxJS']);
  });

  it('should filter skills case-insensitively and trim whitespace on user input', () => {
    const inputEl: HTMLInputElement = fixture.nativeElement.querySelector('.filter-input');
    inputEl.value = '  rxjs  ';
    inputEl.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(component.searchQuery()).toBe('  rxjs  ');
    expect(component.filteredSkills().length).toBe(1);
    expect(component.filteredSkills()[0].category).toBe('Frontend Frameworks & State');
    expect(component.filteredSkills()[0].items.map((i) => i.name)).toEqual(['RxJS']);

    const renderedCategories = fixture.nativeElement.querySelectorAll('.skill-category');
    const renderedTags = fixture.nativeElement.querySelectorAll('.tag');
    expect(renderedCategories.length).toBe(1);
    expect(renderedTags.length).toBe(1);
    expect(renderedTags[0].textContent.trim()).toBe('RxJS');
  });

  it('should display the empty state message when no skills match the search query', () => {
    const inputEl: HTMLInputElement = fixture.nativeElement.querySelector('.filter-input');
    inputEl.value = 'GraphQL';
    inputEl.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(component.filteredSkills().length).toBe(0);

    const emptyMsg: HTMLElement | null = fixture.nativeElement.querySelector('.empty-msg');
    expect(emptyMsg).toBeTruthy();
    expect(emptyMsg?.textContent).toContain('No skills matched "GraphQL".');
  });

  it('should restore all skill groups when the search query is cleared', () => {
    const inputEl: HTMLInputElement = fixture.nativeElement.querySelector('.filter-input');

    // Filter down first
    inputEl.value = 'Docker';
    inputEl.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.tag').length).toBe(1);

    // Clear input
    inputEl.value = '';
    inputEl.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(component.filteredSkills().length).toBe(2);
    expect(fixture.nativeElement.querySelectorAll('.tag').length).toBe(6);
    expect(fixture.nativeElement.querySelector('.empty-msg')).toBeNull();
  });
});
