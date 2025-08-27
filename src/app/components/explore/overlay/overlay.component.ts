import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-overlay',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './overlay.component.html',
  styleUrls: ['./overlay.component.css']
})
export class OverlayComponent {
  @Input() title: string = '';
  @Input() description: string = '';
  @Input() gallery: string[] = [];
  @Output() close = new EventEmitter<void>();


  openModal(image: string): void {}
  
  closeOverlay(): void {
    this.close.emit();
  }
}
