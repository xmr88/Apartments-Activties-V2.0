import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common'; // ✅ важно!

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule], // ✅ добави това!
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  isShown: boolean = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const yOffset = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    this.isShown = yOffset > 300;
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
