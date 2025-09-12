import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RxjsShowcaseComponent } from './rxjs-showcase.component';

describe('RxjsShowcaseComponent', () => {
  let component: RxjsShowcaseComponent;
  let fixture: ComponentFixture<RxjsShowcaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsShowcaseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RxjsShowcaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
