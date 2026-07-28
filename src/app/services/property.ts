import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Property {
  id : string;
  title: string;
  price: number;
  description: string;
  address: string;
  imageUrl: string;
  bedrooms: number;
  bathrooms: number;
}

@Injectable({
  providedIn: 'root',
})
export class PropertyService {
  private properties: Property[] = [
    {
      id: '101',
      title: 'Modern Luxury Villa in Riverside',
      price: 849000,
      description: 'Stunning 4-bedroom executive estate featuring ope-concept living spaces and panoramic water views.',
      address: '1244 Riverside Dr, Windsor, ON',
      imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9',
      bedrooms: 4,
      bathrooms: 3
    },
    {
      id: '102',
      title: 'Downtown Executive Loft',
      price: 499000,
      description: 'Sleek urban loft with industrial accents, soaring ceilings, and modern fixtures.',
      address: '500 Ouellette Ave, Windsor, ON',
      imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2',
      bedrooms: 4,
      bathrooms: 3
    }
  ];

  public getProperties(): Observable<Property[]> {
    return of(this.properties);
  }
  public getPropertyById(id: string): Observable<Property | undefined> {
    const item = this.properties.find(p => p.id === id);
    return of(item);
  }
}
