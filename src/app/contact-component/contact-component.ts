import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';

function noWhitespaceValidator(control: AbstractControl): ValidationErrors | null {
  const isWhitespace = (control.value || '').trim().length === 0;
  return isWhitespace ? { whitespace: true } : null;
}

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-contact-component',
  styleUrl: './contact-component.css',
  templateUrl: './contact-component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  readonly recipientEmail = 'kumarsunnyd01@gmail.com';

  readonly submitted = signal(false);
  readonly copied = signal(false);
  readonly lastInquiry = signal<{ subject: string; body: string } | null>(null);
  private copyTimeoutId: ReturnType<typeof setTimeout> | null = null;

  readonly contactForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, noWhitespaceValidator]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(15), noWhitespaceValidator]],
  });

  isMobileDevice(): boolean {
    if (typeof navigator === 'undefined') return false;
    return /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(navigator.userAgent);
  }

  isInvalid(controlName: 'name' | 'email' | 'message'): boolean {
    const control = this.contactForm.controls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const { name, email, message } = this.contactForm.getRawValue();
    const subject = `Portfolio Inquiry from ${name}`;
    const body = `From: ${name} (${email})\n\n${message}`;

    this.lastInquiry.set({ subject, body });
    this.submitted.set(true);
  }

  getGmailWebUrl(): string {
    const params = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: this.recipientEmail,
    });

    const inquiry = this.lastInquiry();
    if (inquiry) {
      params.set('su', inquiry.subject);
      params.set('body', inquiry.body);
    }

    const host = ['mail', 'google', 'com'].join('.');
    return `https://${host}/mail/?${params.toString()}`;
  }

  getMailtoUrl(): string {
    const inquiry = this.lastInquiry();
    const base = 'mailto:' + this.recipientEmail;
    if (!inquiry) return base;

    return (
      base +
      '?subject=' +
      encodeURIComponent(inquiry.subject) +
      '&body=' +
      encodeURIComponent(inquiry.body)
    );
  }

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.recipientEmail);
    } catch {
      const tempInput = document.createElement('input');
      tempInput.value = this.recipientEmail;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
    }

    this.copied.set(true);
    if (this.copyTimeoutId) {
      clearTimeout(this.copyTimeoutId);
    }
    this.copyTimeoutId = setTimeout(() => this.copied.set(false), 2500);
  }

  resetForm(): void {
    this.contactForm.reset();
    this.submitted.set(false);
    this.lastInquiry.set(null);
  }
}
