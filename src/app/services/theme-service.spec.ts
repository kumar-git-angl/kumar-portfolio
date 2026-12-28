import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { ThemeService } from './theme-service';

describe('ThemeService', () => {
  let service: ThemeService;
  let documentRef: Document;
  const storageKey = 'portfolio-theme';

  const mockMatchMedia = (matches: boolean) => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      configurable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn().mockReturnValue(false),
      })),
    });
  };

  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('light-theme', 'dark-theme');
    mockMatchMedia(false); // Default to dark OS preference across all tests
  });

  afterEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('light-theme', 'dark-theme');
    vi.restoreAllMocks();
  });

  function createService(): ThemeService {
    TestBed.configureTestingModule({});
    documentRef = TestBed.inject(DOCUMENT);
    const instance = TestBed.inject(ThemeService);
    TestBed.flushEffects();
    return instance;
  }

  it('should initialize with saved theme from localStorage when available', () => {
    localStorage.setItem(storageKey, 'light');
    service = createService();

    expect(service.theme()).toBe('light');
    expect(documentRef.documentElement.classList.contains('light-theme')).toBe(true);
    expect(documentRef.documentElement.classList.contains('dark-theme')).toBe(false);
  });

  it('should fall back to OS color scheme preference when localStorage is empty', () => {
    mockMatchMedia(true); // Simulate OS light mode
    service = createService();

    expect(service.theme()).toBe('light');
    expect(documentRef.documentElement.classList.contains('light-theme')).toBe(true);
  });

  it('should default to dark theme when localStorage is empty and OS prefers dark', () => {
    mockMatchMedia(false);
    service = createService();

    expect(service.theme()).toBe('dark');
    expect(documentRef.documentElement.classList.contains('dark-theme')).toBe(true);
  });

  it('should toggle between dark and light themes and sync DOM classes and localStorage', () => {
    localStorage.setItem(storageKey, 'dark');
    service = createService();

    service.toggleTheme();
    TestBed.flushEffects();

    expect(service.theme()).toBe('light');
    expect(documentRef.documentElement.classList.contains('light-theme')).toBe(true);
    expect(documentRef.documentElement.classList.contains('dark-theme')).toBe(false);
    expect(localStorage.getItem(storageKey)).toBe('light');

    service.toggleTheme();
    TestBed.flushEffects();

    expect(service.theme()).toBe('dark');
    expect(documentRef.documentElement.classList.contains('dark-theme')).toBe(true);
    expect(documentRef.documentElement.classList.contains('light-theme')).toBe(false);
    expect(localStorage.getItem(storageKey)).toBe('dark');
  });

  it('should explicitly set theme via setTheme()', () => {
    service = createService();

    service.setTheme('light');
    TestBed.flushEffects();

    expect(service.theme()).toBe('light');
    expect(documentRef.documentElement.classList.contains('light-theme')).toBe(true);
    expect(localStorage.getItem(storageKey)).toBe('light');
  });
});
