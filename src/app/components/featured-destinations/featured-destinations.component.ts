import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Star, MapPin, ArrowRight } from 'lucide-angular';

interface Destination {
  id: number;
  name: string;
  image: string;
  price: string;
  rating: number;
  reviews: number;
}

@Component({
  selector: 'app-featured-destinations',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './featured-destinations.component.html',
  styleUrls: ['./featured-destinations.component.css']
})
export class FeaturedDestinationsComponent {
  readonly Star = Star;
  readonly MapPin = MapPin;
  readonly ArrowRight = ArrowRight;

  destinations: Destination[] = [
    {
      id: 1,
      name: 'Paris, France',
      image: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
      price: 'From $899',
      rating: 4.9,
      reviews: 2847,
    },
    {
      id: 2,
      name: 'Santorini, Greece',
      image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
      price: 'From $1,299',
      rating: 4.8,
      reviews: 1923,
    },
    {
      id: 3,
      name: 'Tokyo, Japan',
      image: 'https://images.unsplash.com/photo-1640871426525-a19540c45a39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
      price: 'From $1,099',
      rating: 4.9,
      reviews: 3124,
    },
    {
      id: 4,
      name: 'Bali, Indonesia',
      image: 'https://images.unsplash.com/photo-1704253411612-e4deb715dcd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
      price: 'From $799',
      rating: 4.7,
      reviews: 2156,
    },
    {
      id: 5,
      name: 'Dubai, UAE',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
      price: 'From $1,499',
      rating: 4.8,
      reviews: 2689,
    },
    {
      id: 6,
      name: 'Maldives',
      image: 'https://images.unsplash.com/photo-1682308999971-208126ba75ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
      price: 'From $1,899',
      rating: 5.0,
      reviews: 1847,
    },
  ];
}