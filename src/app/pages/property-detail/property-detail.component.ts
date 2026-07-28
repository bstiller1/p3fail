import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PropertyService, Property } from '../../services/property';
import { SeoService } from '../../services/seo';
import { AnalyticsService } from '../../services/analytics';

@Component({
  selector: 'app-property-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './property-detail.component.html',
  styleUrl: './property-detail.component.css',
})
export class PropertyDetailComponent implements OnInit{
  public property?: Property;

  constructor(
    private route: ActivatedRoute,
    private propertyService: PropertyService,
    private seoService: SeoService,
    private analyticsService: AnalyticsService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '101';

    this.propertyService.getPropertyById(id).subscribe(item => {
      if (item) {
        this.property = item;

        // Apply Dynamic SEO & Schema.org Structured Data
        this.seoService.setPropertySeo({
          title: `${item.title} | Premier Listings`,
          description: item.description,
          ogImage: item.imageUrl,
          canonicalUrl: `https://localhost:4200/properties/${item.id}`,
          schema: {
            '@context': 'https://schema.org',
            '@type': 'Single Family Residence',
            'name': item.title,
            'description': item.description,
            'image':item.imageUrl,
            'offers': {
              '@type': 'Offer',
              'price': item.price,
              'priceCurrency': 'CAD'
            }
          }
        });
        // Fire E-Commerce View Event
        this.analyticsService.trackCustomEvent('view_item', {
          currency: 'CAD',
          value: item.price,
          items: [{ item_id: item.id, item_name: item.title}]
        });
      }
    });
  }
}
