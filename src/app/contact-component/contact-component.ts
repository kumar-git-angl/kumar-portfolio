import { Component, inject, signal } from '@angular/core';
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
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  readonly submitted = signal(false);
  readonly recipientEmail = 'kumarsunnyd01@gmail.com';

  readonly contactForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, noWhitespaceValidator]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(15), noWhitespaceValidator]],
  });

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
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:${this.recipientEmail}?subject=${subject}&body=${body}`;
    this.submitted.set(true);
  }

  resetForm(): void {
    this.contactForm.reset();
    this.submitted.set(false);
  }
}
