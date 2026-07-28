import { Injectable, Inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/core';

export interface PropertySeoConfig {
  title: string;
  description: string;
  ogImage?: string;
  canonicalUrl: string;
  schema?: Record<string, unknown>;
}

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  constructor(
    private titleService: Title,
    private metaService: Meta,
    @Inject(DOCUMENT) private document: Document
  ){}

  public setPropertySeo(config: PropertySeoConfig): void {
    this.titleService.setTitle(config.title);
    this.metaService.updateTag({ name: 'description', content: config.description });
    this.metaService.updateTag({ property: 'og:title', content: config.title });
    this.metaService.updateTag({ property: 'og:description', content: config.description });
    this.metaService.updateTag({ property: 'og:type', content: 'website '});
    this.metaService.updateTag({ property: 'og:url', content: config.canonicalUrl});
    if (config.ogImage) {
      this.metaService.updateTag({ property: 'og:image', content: config.ogImage });
    }
    this.updateCannonicalUrl(config.canonicalUrl);

    if (config.schema) {
      this.updateJsonLdSchema(config.schema);
    }
  }

  private updateCannonicalUrl(url: string): void {
    let link: HTMLLinkElement | null = this.document.querySelector("link[rel='cannonical]");
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonnical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private updateJsonLdSchema(schemaData: Record<string, unknown>): void {
    let scriptTag = this.document.getElementById('property-json-ld') as HTMLScriptElement;
    if (!scriptTag){
      scriptTag = this.document.createElement('script');
      scriptTag.id = 'property-json-ld';
      scriptTag.type = 'application/ld+json';
      this.document.head.appendChild(scriptTag);
    }
    scriptTag.text = JSON.stringify(schemaData);
  }
}
