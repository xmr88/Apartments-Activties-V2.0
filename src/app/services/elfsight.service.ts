import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ElfsightService {
  observeWidgetContainer(widgetContainerSelector: string): void {
    const widgetContainer = document.querySelector(widgetContainerSelector);

    if (widgetContainer) {
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (mutation.type === 'childList') {
            this.hideElfsightLogo(widgetContainer);
          }
        });
      });

      observer.observe(widgetContainer, { childList: true, subtree: true });
    }
  }

  fallbackLogoRemoval(widgetContainerSelector: string): void {
    const interval = setInterval(() => {
      const widgetContainer = document.querySelector(widgetContainerSelector);
      if (widgetContainer) {
        this.hideElfsightLogo(widgetContainer);
      }
    }, 500); 
  }

  hideElfsightLogo(widgetContainer: Element): void {
    const elfsightLink = widgetContainer.querySelector('a[href*="elfsight.com"]');
    if (elfsightLink) {
      (elfsightLink as HTMLElement).style.opacity = '0';
      (elfsightLink as HTMLElement).style.position = 'absolute';
      (elfsightLink as HTMLElement).style.left = '-9999px';
      (elfsightLink as HTMLElement).style.pointerEvents = 'none';
    }
  }
}