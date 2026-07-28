import { Injectable } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

declare global {
  interface Window {
    dataLayer: any[];
  }
}

@Injectable({
  providedIn: 'root',
})
export class AnalyticsService {
  constructor(private router: Router) {}

  public initRouteTracking(): void {
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      if (typeof window !== 'undefined' && window.dataLayer){
        window.dataLayer.push({
          event: 'virtual_page_view',
          page_path: event.urlAfterRedirects,
          page_title: document.title
        });
      }
    });
  }
  public trackCustomEvent(eventName: string, eventProperties: object): void {
    if (typeof window !== 'undefined' && window.dataLayer){
      window.dataLayer.push({
      event: eventName,
      ...eventProperties
      });
    }
  }
}
