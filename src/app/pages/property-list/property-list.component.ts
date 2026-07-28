import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PropertyService, Property } from '../../services/property';
import { SeoService } from '../../services/seo';

@Component({
  selector: 'app-property-list',
  standalone: true,
  // imports: [CommonModule, RouterLink],
  imports: [RouterLink],
  templateUrl: './property-list.component.html',
  styleUrl: './property-list.component.css',
})
export default class PropertyListComponent implements OnInit {
  public properties: Property[] = [];

  constructor(
    private propertyService: PropertyService,
    private seoService: SeoService
  ) {}

  ngOnInit(): void {
    this.seoService.setPropertySeo({
      title: 'Luxury Homes & Real Estate Listings | Premier Listings',
      description: 'Explore upscale properties and luxury homes for sale in the region.',
      canonicalUrl: 'https://localhost:4200/properties'
    });

    this.propertyService.getProperties().subscribe(data => {
      this.properties = data;
    })
  }
  
}
