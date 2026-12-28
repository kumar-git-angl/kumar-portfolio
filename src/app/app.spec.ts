import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { App } from './app';

describe('AppComponent', () => {
  let component: App;
  let fixture: ComponentFixture<App>;

  beforeEach(async () => {
    // Mock window.matchMedia for ThemeService in jsdom
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      configurable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn().mockReturnValue(false),
      })),
    });

    // Mock IntersectionObserver for NavbarComponent scroll-spy in jsdom
    const MockIntersectionObserver = vi.fn(function (this: IntersectionObserver) {
      return {
        observe: vi.fn(),
        unobserve: vi.fn(),
        disconnect: vi.fn(),
        root: null,
        rootMargin: '',
        thresholds: [],
        takeRecords: () => [],
      };
    });
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);

    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('should create the root portfolio application', () => {
    expect(component).toBeTruthy();
  });

  it('should render all major child components and portfolio sections', () => {
    const compiled: HTMLElement = fixture.nativeElement;

    expect(compiled.querySelector('app-navbar-component')).toBeTruthy();
    expect(compiled.querySelector('app-profile-component, app-profile-component')).toBeTruthy();
    expect(compiled.querySelector('app-skills-component')).toBeTruthy();
    expect(compiled.querySelector('app-experience-component')).toBeTruthy();
    expect(compiled.querySelector('app-projects-component')).toBeTruthy();
    expect(compiled.querySelector('#education')).toBeTruthy();
    expect(compiled.querySelector('app-contact-component')).toBeTruthy();
    expect(compiled.querySelector('app-footer-component')).toBeTruthy();
  });

  it('should render Education & Certification details from profile data', () => {
    const eduSection: HTMLElement = fixture.nativeElement.querySelector('#education');

    expect(eduSection.textContent).toContain('Bachelor of Engineering (B.E.)');
    expect(eduSection.textContent).toContain('Information Science and Engineering');
    expect(eduSection.textContent).toContain('SSIT Tumkur');
    expect(eduSection.textContent).toContain('Agentic AI Masterclass');
  });
});
