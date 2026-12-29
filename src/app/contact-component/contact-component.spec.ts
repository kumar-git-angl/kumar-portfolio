import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContactComponent } from './contact-component';

describe('ContactComponent', () => {
  let component: ContactComponent;
  let fixture: ComponentFixture<ContactComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should create and initialize with an invalid form and disabled submit button', () => {
    expect(component).toBeTruthy();
    expect(component.contactForm.invalid).toBe(true);

    const submitBtn: HTMLButtonElement = fixture.nativeElement.querySelector('.submit-btn');
    expect(submitBtn.disabled).toBe(true);
  });

  it('should reject whitespace-only values using custom noWhitespaceValidator', () => {
    const nameControl = component.contactForm.controls.name;
    nameControl.setValue('     ');
    nameControl.markAsTouched();
    fixture.detectChanges();

    expect(nameControl.hasError('whitespace')).toBe(true);
    expect(component.isInvalid('name')).toBe(true);

    const errorAlert: HTMLElement | null = fixture.nativeElement.querySelector('[role="alert"]');
    expect(errorAlert?.textContent).toContain('Please enter a valid name.');
  });

  it('should validate email format and minimum message length', () => {
    const { email, message } = component.contactForm.controls;

    email.setValue('not-an-email');
    email.markAsTouched();
    expect(email.hasError('email')).toBe(true);

    message.setValue('Short msg');
    message.markAsTouched();
    expect(message.hasError('minlength')).toBe(true);

    fixture.detectChanges();
    const alerts = fixture.nativeElement.querySelectorAll('[role="alert"]');
    expect(alerts.length).toBe(2);
  });

  it('should not submit when onSubmit() is called on an invalid form', () => {
    component.onSubmit();
    fixture.detectChanges();

    expect(component.submitted()).toBe(false);
    expect(fixture.nativeElement.querySelector('.success-banner')).toBeNull();
  });

  it('should submit a valid form, display confirmation banner, and reset on button click', () => {
    component.contactForm.setValue({
      name: 'Hiring Manager',
      email: 'recruiter@company.com',
      message: 'We would love to schedule an interview for a Frontend Developer role.',
    });
    fixture.detectChanges();

    const submitBtn: HTMLButtonElement = fixture.nativeElement.querySelector('.submit-btn');
    expect(submitBtn.disabled).toBe(false);

    component.onSubmit();
    fixture.detectChanges();

    expect(component.submitted()).toBe(true);
    const banner: HTMLElement | null = fixture.nativeElement.querySelector('.success-banner');
    expect(banner?.textContent).toContain(
      "Message prepared! Choose how you'd like to send it: ✉️ Open in Gmail Web ↗  📧 Default Mail App  📋 Copy Email Edit",
    );

    // Reset form
    const resetBtn: HTMLButtonElement = fixture.nativeElement.querySelector('.reset-btn');
    resetBtn.click();
    fixture.detectChanges();

    expect(component.submitted()).toBe(false);
    expect(component.contactForm.controls.name.value).toBe('');
    expect(fixture.nativeElement.querySelector('form')).toBeTruthy();
  });
});
