import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Restaurant {
  name: string;
  image: string;
  link: string;
}

interface Destination {
  name: string;
  image: string;
  description: string;
  location: string; 
  link?:string;
}

@Component({
  selector: 'app-overlay',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './overlay.component.html',
  styleUrls: ['./overlay.component.css']
})
export class OverlayComponent implements OnInit, OnDestroy {
  @Input() title: string = '';
  @Input() gallery: string[] = [];
  @Input() description: string = '';
  @Input() restaurants: Restaurant[] = [];
  @Input() destinations: Destination[] = [];

  @Output() close = new EventEmitter<void>();

  selectedIndex: number = 0;
  intervalId: any;

  ngOnInit(): void {
    this.startAutoChange();
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }

  closeOverlay() {
    this.close.emit();
  }

  selectDestination(index: number): void {
    this.selectedIndex = index;
  }

  prevDestination(): void {
    this.selectedIndex =
      (this.selectedIndex - 1 + this.destinations.length) % this.destinations.length;
  }

  nextDestination(): void {
    this.selectedIndex =
      (this.selectedIndex + 1) % this.destinations.length;
  }

  startAutoChange(): void {
    this.intervalId = setInterval(() => {
      this.nextDestination();
    }, 20000); // 20 seconds
  }
}
