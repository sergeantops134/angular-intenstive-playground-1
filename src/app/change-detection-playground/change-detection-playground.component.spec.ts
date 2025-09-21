import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChangeDetectionPlaygroundComponent } from './change-detection-playground.component';

describe('ChangeDetectionPlaygroundComponent', () => {
  let component: ChangeDetectionPlaygroundComponent;
  let fixture: ComponentFixture<ChangeDetectionPlaygroundComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChangeDetectionPlaygroundComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChangeDetectionPlaygroundComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
