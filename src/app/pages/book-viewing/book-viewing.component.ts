import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { SeoService } from '../../services/seo';
import { AnalyticsService } from '../../services/analytics';

@Component({
  selector: 'app-book-viewing',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './book-viewing.component.html',
  styleUrl: './book-viewing.component.css',
})
export class BookViewingComponent implements OnInit {
  public bookingForm!: FormGroup;
  public propertyId = '';
  public submitted = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private seoService: SeoService,
    private analyticsService: AnalyticsService
  ) {}

  ngOnInit(): void {
    this.propertyId = this.route.snapshot.queryParamMap.get('propertyId') || 'General';

    this.seoService.setPropertySeo({
      title: 'Schedule a Property Viewing | Premier Listings',
      description: 'Book a tour for your preferred property.',
      canonicalUrl: 'https://localhost:4200/book-viewing'
    });

    this.bookingForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      preferredDate: ['', Validators.required]
    });
  }

  public onSubmit():void {
    if (this.bookingForm.valid) {
      this.submitted = true;

      // Pushes conversion payload directly to GA4 and Meta tags
      this.analyticsService.trackCustomEvent('lead_form_submission', {
        property_id: this.propertyId,
        lead_type: 'Scheduke Showing'
      });

      this.bookingForm.reset();
    } else {
      this.bookingForm.markAllAsTouched();
    }
    }
  }
