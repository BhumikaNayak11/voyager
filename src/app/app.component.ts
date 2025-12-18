import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroCarouselComponent } from './components/hero-carousel/hero-carousel.component';
import { BookingOptionsComponent } from './components/booking-options/booking-options.component';
import { FeaturedDestinationsComponent } from './components/featured-destinations/featured-destinations.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroCarouselComponent,
    BookingOptionsComponent,
    FeaturedDestinationsComponent,
    FooterComponent
  ],
  template: `
    <div class="min-h-screen">
      <app-navbar></app-navbar>
      <app-hero-carousel></app-hero-carousel>
      <app-booking-options></app-booking-options>
      <app-featured-destinations></app-featured-destinations>
      <app-footer></app-footer>
    </div>
  `
})
export class AppComponent {
  title = 'Voyager';
}