import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, Plane, Train, Bus, MapPin, Calendar, Users } from 'lucide-angular';

interface BookingType {
  id: string;
  label: string;
  icon: any;
}

@Component({
  selector: 'app-booking-options',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  templateUrl: './booking-options.component.html',
  styleUrls: ['./booking-options.component.css']
})
export class BookingOptionsComponent {
  readonly Plane = Plane;
  readonly Train = Train;
  readonly Bus = Bus;
  readonly MapPin = MapPin;
  readonly Calendar = Calendar;
  readonly Users = Users;

  activeTab = 'flight';

  bookingTypes: BookingType[] = [
    { id: 'flight', label: 'Flights', icon: Plane },
    { id: 'train', label: 'Trains', icon: Train },
    { id: 'bus', label: 'Buses', icon: Bus },
    { id: 'destination', label: 'Destinations', icon: MapPin },
  ];

  setActiveTab(tabId: string) {
    this.activeTab = tabId;
  }

  getSearchLabel(): string {
    const labels: { [key: string]: string } = {
      flight: 'Flights',
      train: 'Trains',
      bus: 'Buses',
      destination: 'Destinations'
    };
    return labels[this.activeTab] || 'Results';
  }
}