import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-footer-component',
  styleUrl: './footer-component.css',
  templateUrl: './footer-component.html',
})
export class FooterComponent {
  name = input.required<string>();
  location = input.required<string>();
  email = input.required<string>();
  phone = input.required<string>();
  liveProjectUrl = input.required<string>();
}
