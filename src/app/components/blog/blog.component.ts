import { Component, AfterViewInit } from '@angular/core';
import { ElfsightService } from '../../services/elfsight.service';

@Component({
  selector: 'app-blog',
  standalone: true,
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css']
})
export class BlogComponent implements AfterViewInit {

  constructor(private elfsightService: ElfsightService) {} 

  ngAfterViewInit(): void {
    this.elfsightService.observeWidgetContainer('.elfsight-app-458ecdec-4971-4132-aa92-f25348204936');
    this.elfsightService.fallbackLogoRemoval('.elfsight-app-458ecdec-4971-4132-aa92-f25348204936');
  }
}