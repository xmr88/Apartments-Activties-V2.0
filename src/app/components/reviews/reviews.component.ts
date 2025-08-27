import { Component, AfterViewInit } from '@angular/core';
import { ElfsightService } from '../../services/elfsight.service';

@Component({
  selector: 'app-reviews',
  standalone: true,
  templateUrl: './reviews.component.html',
  styleUrls: ['./reviews.component.css'],
})
export class ReviewsComponent implements AfterViewInit {

  constructor(private elfsightService: ElfsightService) {}

  ngAfterViewInit(): void {
    this.elfsightService.observeWidgetContainer('.elfsight-app-da76bde5-1ac0-4b2f-8528-a6053e8bb1f6');
    this.elfsightService.fallbackLogoRemoval('.elfsight-app-da76bde5-1ac0-4b2f-8528-a6053e8bb1f6');
  }
}