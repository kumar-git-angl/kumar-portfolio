import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { ProfileComponent } from './profile-component';
import { ResumePdfService } from '../services/resume-pdf.services';
import { Metric } from '../models/portfolio.model';

describe('ProfileComponent', () => {
  let component: ProfileComponent;
  let fixture: ComponentFixture<ProfileComponent>;
  let mockResumePdfService: {
    downloadResume: ReturnType<typeof vi.fn>;
  };

  const mockMetrics: Metric[] = [
    { value: '5+ Years', label: 'Enterprise Frontend Experience' },
    { value: '65% → 88%', label: 'Unit Test Coverage Boost' },
  ];

  beforeEach(async () => {
    mockResumePdfService = {
      downloadResume: vi.fn().mockResolvedValue(undefined),
    };

    await TestBed.configureTestingModule({
      imports: [ProfileComponent],
      providers: [{ provide: ResumePdfService, useValue: mockResumePdfService }],
    }).compileComponents();

    fixture = TestBed.createComponent(ProfileComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('name', 'Kumar Sunny');
    fixture.componentRef.setInput('title', 'Software & Frontend Developer');
    fixture.componentRef.setInput('availability', 'Available for Frontend Roles');
    fixture.componentRef.setInput('summary', 'Frontend specialist with 5+ years experience.');
    fixture.componentRef.setInput('email', 'kumarsunnyd01@gmail.com');
    fixture.componentRef.setInput('metrics', mockMetrics);
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should create and render profile details and metrics', () => {
    expect(component).toBeTruthy();

    const heading: HTMLElement = fixture.nativeElement.querySelector('#profile-heading');
    expect(heading.textContent).toContain('Kumar Sunny');

    const metricCards = fixture.nativeElement.querySelectorAll('.metric-card');
    expect(metricCards.length).toBe(2);
    expect(metricCards[0].textContent).toContain('5+ Years');
  });

  it('should display initials fallback when avatarUrl is empty', () => {
    const fallbackEl: HTMLElement | null = fixture.nativeElement.querySelector('.avatar-fallback');
    const imgEl: HTMLImageElement | null = fixture.nativeElement.querySelector('.avatar-img');

    expect(fallbackEl).toBeTruthy();
    expect(fallbackEl?.textContent?.trim()).toBe('KS');
    expect(imgEl).toBeNull();
  });

  // it('should preview uploaded photo file and clean up object URL on reset', () => {
  //   vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:mock-preview-url');
  //   const revokeSpy = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});

  //   const mockFile = new File(['dummy'], 'photo.png', { type: 'image/png' });
  //   const fileInput: HTMLInputElement = fixture.nativeElement.querySelector('input[type="file"]');

  //   Object.defineProperty(fileInput, 'files', { value: [mockFile] });
  //   fileInput.dispatchEvent(new Event('change'));
  //   fixture.detectChanges();

  //   expect(component.uploadedPreviewUrl()).toBe('blob:mock-preview-url');
  //   const imgEl: HTMLImageElement = fixture.nativeElement.querySelector('.avatar-img');
  //   expect(imgEl.src).toBe('blob:mock-preview-url');

  //   // Reset photo
  //   const resetBtn: HTMLButtonElement = fixture.nativeElement.querySelector('.reset-chip');
  //   resetBtn.click();
  //   fixture.detectChanges();

  //   expect(revokeSpy).toHaveBeenCalledWith('blob:mock-preview-url');
  //   expect(component.uploadedPreviewUrl()).toBeNull();
  // });

  it('should call ResumePdfService.downloadResume() and toggle loading state', async () => {
    let resolveDownload!: () => void;
    mockResumePdfService.downloadResume.mockReturnValue(
      new Promise<void>((resolve) => {
        resolveDownload = resolve;
      }),
    );

    const downloadPromise = component.onDownloadResume();
    fixture.detectChanges();

    expect(component.isGeneratingPdf()).toBe(true);
    const downloadBtn: HTMLButtonElement =
      fixture.nativeElement.querySelector('.btn-outline-accent');
    expect(downloadBtn.disabled).toBe(true);
    expect(downloadBtn.textContent).toContain('Generating PDF...');

    resolveDownload();
    await downloadPromise;
    fixture.detectChanges();

    expect(mockResumePdfService.downloadResume).toHaveBeenCalledTimes(1);
    expect(component.isGeneratingPdf()).toBe(false);
    expect(downloadBtn.disabled).toBe(false);
  });
});
