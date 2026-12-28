import { Component, computed, inject, input, signal } from '@angular/core';
import { Metric } from '../models/portfolio.model';
import { ResumePdfService } from '../services/resume-pdf.services';

@Component({
  imports: [],
  selector: 'app-profile-component',
  styleUrl: './profile-component.css',
  templateUrl: './profile-component.html',
})
export class ProfileComponent {
  name = input.required<string>();
  initials = input<string>('KS');
  avatarUrl = input<string>('');
  title = input.required<string>();
  availability = input.required<string>();
  summary = input.required<string>();
  email = input.required<string>();
  metrics = input.required<Metric[]>();

  readonly uploadedPreviewUrl = signal<string | null>(null);
  readonly imageFailed = signal(false);

  readonly activeAvatarUrl = computed(() => this.uploadedPreviewUrl() || this.avatarUrl());

  private readonly resumePdfService = inject(ResumePdfService);
  readonly isGeneratingPdf = signal(false);

  async onDownloadResume(): Promise<void> {
    this.isGeneratingPdf.set(true);
    try {
      await this.resumePdfService.downloadResume();
    } finally {
      this.isGeneratingPdf.set(false);
    }
  }

  onFileSelected(event: Event): void {
    const inputEl = event.target as HTMLInputElement;
    const file = inputEl.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    this.imageFailed.set(false);
    this.uploadedPreviewUrl.set(previewUrl);
  }

  onImageError(): void {
    this.imageFailed.set(true);
  }

  resetAvatar(): void {
    const current = this.uploadedPreviewUrl();
    if (current) {
      URL.revokeObjectURL(current);
    }
    this.uploadedPreviewUrl.set(null);
    this.imageFailed.set(false);
  }
}
