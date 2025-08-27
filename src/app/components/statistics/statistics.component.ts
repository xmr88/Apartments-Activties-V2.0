import { Component } from '@angular/core';

@Component({
  selector: 'app-statistics',
  imports: [],
  templateUrl: './statistics.component.html',
  styleUrl: './statistics.component.css'
})
export class StatisticsComponent {
  ngAfterViewInit() {
    const video: HTMLVideoElement | null = document.getElementById('myVideo') as HTMLVideoElement;
    if (video) {
      video.muted = true;
      video.play().catch(err => {
        console.warn("Video autoplay error:", err);
      });
    }
  }
  
}
