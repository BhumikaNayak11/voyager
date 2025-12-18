import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, ChevronLeft, ChevronRight } from 'lucide-angular';

interface Destination {
  id: number;
  image: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-hero-carousel',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './hero-carousel.component.html',
  styleUrls: ['./hero-carousel.component.css']
})
export class HeroCarouselComponent implements OnInit, OnDestroy {
  readonly ChevronLeft = ChevronLeft;
  readonly ChevronRight = ChevronRight;
  
  currentSlide = 0;
  private intervalId: any;

  destinations: Destination[] = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1714412192114-61dca8f15f68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwcGFyYWRpc2V8ZW58MXx8fHwxNzY1NzY2MDA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Tropical Paradise',
      description: 'Discover pristine beaches and crystal-clear waters',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1713959989861-2425c95e9777?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZSUyMHRyYXZlbHxlbnwxfHx8fDE3NjU3NjAwNjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Mountain Adventures',
      description: 'Explore breathtaking peaks and scenic trails',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1513563326940-e76e4641069e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwc2t5bGluZSUyMG5pZ2h0fGVufDF8fHx8MTc2NTcxMTMzM3ww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Urban Escapes',
      description: 'Experience vibrant cities and cultural wonders',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1648607560570-4ee80c5914c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxub3J0aGVybiUyMGxpZ2h0cyUyMGF1cm9yYXxlbnwxfHx8fDE3NjU4MDMzOTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Northern Lights',
      description: 'Witness the magical aurora borealis',
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1641919504964-a406b28273a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNlcnQlMjBkdW5lcyUyMHN1bnNldHxlbnwxfHx8fDE3NjU3NDk0MTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Desert Wonders',
      description: 'Journey through golden dunes and ancient landscapes',
    },
  ];

  ngOnInit() {
    this.startAutoPlay();
  }

  ngOnDestroy() {
    this.stopAutoPlay();
  }

  startAutoPlay() {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  stopAutoPlay() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.destinations.length;
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.destinations.length) % this.destinations.length;
  }
}