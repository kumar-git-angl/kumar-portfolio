import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FooterComponent } from './footer-component';

describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('name', 'Kumar Sunny');
    fixture.componentRef.setInput('location', 'Hyderabad, Telangana, 500032');
    fixture.componentRef.setInput('email', 'kumarsunnyd01@gmail.com');
    fixture.componentRef.setInput('phone', '+91 9113209966');
    fixture.componentRef.setInput('liveProjectUrl', 'https://ecommerce-client-app-mu.vercel.app');
    fixture.detectChanges();
  });

  it('should create and display location and copyright details', () => {
    expect(component).toBeTruthy();

    const locationEl: HTMLElement = fixture.nativeElement.querySelector('.location');
    expect(locationEl.textContent).toContain('Hyderabad, Telangana, 500032');

    const copyrightEl: HTMLElement = fixture.nativeElement.querySelector('.copyright');
    expect(copyrightEl.textContent).toContain('Kumar Sunny');
  });

  it('should render mailto, tel, and external live project links accurately', () => {
    const links: NodeListOf<HTMLAnchorElement> =
      fixture.nativeElement.querySelectorAll('.contact-links a');

    expect(links.length).toBe(3);

    // Email link
    expect(links[0].getAttribute('href')).toBe('mailto:kumarsunnyd01@gmail.com');
    expect(links[0].textContent?.trim()).toBe('kumarsunnyd01@gmail.com');

    // Phone link
    expect(links[1].getAttribute('href')).toBe('tel:+91 9113209966');
    expect(links[1].textContent?.trim()).toBe('+91 9113209966');

    // External project link
    expect(links[2].getAttribute('href')).toBe('https://ecommerce-client-app-mu.vercel.app');
    expect(links[2].getAttribute('target')).toBe('_blank');
    expect(links[2].getAttribute('rel')).toBe('noopener noreferrer');
  });
});
