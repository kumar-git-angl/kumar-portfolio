import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { vi } from 'vitest';
import { NavbarComponent } from './navbar-component';
import { Theme, ThemeService } from '../services/theme-service';

describe('NavbarComponent', () => {
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;
  let mockThemeService: {
    theme: ReturnType<typeof signal<Theme>>;
    toggleTheme: ReturnType<typeof vi.fn>;
  };

  let observerCallback: IntersectionObserverCallback;
  let disconnectSpy: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    mockThemeService = {
      theme: signal<Theme>('dark'),
      toggleTheme: vi.fn(),
    };

    disconnectSpy = vi.fn();

    // Mock IntersectionObserver for jsdom environment
    const MockIntersectionObserver = vi.fn(function (
      this: IntersectionObserver,
      cb: IntersectionObserverCallback,
    ) {
      observerCallback = cb;
      return {
        observe: vi.fn(),
        unobserve: vi.fn(),
        disconnect: disconnectSpy,
        root: null,
        rootMargin: '',
        thresholds: [],
        takeRecords: () => [],
      };
    });

    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);

    await TestBed.configureTestingModule({
      imports: [NavbarComponent],
      providers: [{ provide: ThemeService, useValue: mockThemeService }],
    }).compileComponents();

    fixture = TestBed.createComponent(NavbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('should create and render all 5 specific navigation items', () => {
    expect(component).toBeTruthy();

    const desktopLinks: NodeListOf<HTMLAnchorElement> =
      fixture.nativeElement.querySelectorAll('.desktop-nav a');
    const labels = Array.from(desktopLinks).map((a) => a.textContent?.trim());

    expect(labels).toEqual(['Skills', 'Experience', 'Projects', 'Education', 'Contact']);
  });

  it('should highlight active link and set aria-current="page" on selection', () => {
    component.selectSection('experience');
    fixture.detectChanges();

    const activeLink: HTMLAnchorElement | null =
      fixture.nativeElement.querySelector('.desktop-nav a.active');

    expect(activeLink).toBeTruthy();
    expect(activeLink?.textContent?.trim()).toBe('Experience');
    expect(activeLink?.getAttribute('aria-current')).toBe('page');
  });

  it('should update activeSection when IntersectionObserver detects a section in view', () => {
    const mockSection = document.createElement('section');
    mockSection.id = 'projects';

    observerCallback(
      [{ isIntersecting: true, target: mockSection } as unknown as IntersectionObserverEntry],
      {} as IntersectionObserver,
    );
    fixture.detectChanges();

    expect(component.activeSection()).toBe('projects');
    const activeLink: HTMLAnchorElement | null =
      fixture.nativeElement.querySelector('.desktop-nav a.active');
    expect(activeLink?.textContent?.trim()).toBe('Projects');
  });

  it('should toggle mobile hamburger drawer and close when a link is selected', () => {
    expect(component.mobileMenuOpen()).toBe(false);
    expect(fixture.nativeElement.querySelector('#mobile-nav-drawer')).toBeNull();

    const hamburgerBtn: HTMLButtonElement = fixture.nativeElement.querySelector('.hamburger-btn');
    hamburgerBtn.click();
    fixture.detectChanges();

    expect(component.mobileMenuOpen()).toBe(true);
    expect(hamburgerBtn.getAttribute('aria-expanded')).toBe('true');
    expect(fixture.nativeElement.querySelector('#mobile-nav-drawer')).toBeTruthy();

    // Select first mobile link ('Skills')
    const mobileSkillsLink: HTMLAnchorElement =
      fixture.nativeElement.querySelector('#mobile-nav-drawer a');
    mobileSkillsLink.click();
    fixture.detectChanges();

    expect(component.mobileMenuOpen()).toBe(false);
    expect(component.activeSection()).toBe('skills');
    expect(fixture.nativeElement.querySelector('#mobile-nav-drawer')).toBeNull();
  });

  it('should close the mobile drawer when Escape key is pressed', () => {
    component.mobileMenuOpen.set(true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('#mobile-nav-drawer')).toBeTruthy();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();

    expect(component.mobileMenuOpen()).toBe(false);
    expect(fixture.nativeElement.querySelector('#mobile-nav-drawer')).toBeNull();
  });

  it('should reset activeSection and close mobile drawer when brand logo is clicked', () => {
    component.activeSection.set('contact');
    component.mobileMenuOpen.set(true);
    fixture.detectChanges();

    const brandLogo: HTMLAnchorElement = fixture.nativeElement.querySelector('.logo');
    brandLogo.click();
    fixture.detectChanges();

    expect(component.activeSection()).toBe('');
    expect(component.mobileMenuOpen()).toBe(false);
  });

  it('should call ThemeService.toggleTheme() when theme toggle button is clicked', () => {
    const themeBtn: HTMLButtonElement = fixture.nativeElement.querySelector(
      '.nav-right > .icon-btn:first-of-type',
    );
    themeBtn.click();

    expect(mockThemeService.toggleTheme).toHaveBeenCalledTimes(1);
  });

  it('should disconnect IntersectionObserver when component is destroyed', () => {
    fixture.destroy();
    expect(disconnectSpy).toHaveBeenCalledTimes(1);
  });
});
