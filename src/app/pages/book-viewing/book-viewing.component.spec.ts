import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookViewingComponent } from './book-viewing.component';

describe('BookViewingComponent', () => {
  let component: BookViewingComponent;
  let fixture: ComponentFixture<BookViewingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookViewingComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BookViewingComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
