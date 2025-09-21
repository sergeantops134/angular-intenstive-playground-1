import {
  AfterViewInit,
  ApplicationRef,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component, DestroyRef,
  inject,
  NgZone,
  OnInit
} from '@angular/core';
import { SomeApiService } from "./some-api.service";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";

@Component({
  selector: 'app-change-detection-playground',
  standalone: true,
  imports: [],
  templateUrl: './change-detection-playground.component.html',
  styleUrl: './change-detection-playground.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChangeDetectionPlaygroundComponent implements OnInit, AfterViewInit {
  private readonly someApiService: SomeApiService = inject(SomeApiService);
  private readonly destroyRef: DestroyRef = inject(DestroyRef);
  private readonly cdr: ChangeDetectorRef = inject(ChangeDetectorRef);
  private readonly ngZone: NgZone = inject(NgZone);
  private readonly applicationRef: ApplicationRef = inject(ApplicationRef); // shouldn't be there!

  public data: unknown;


  public ngOnInit(): void {
    this.someApiService.getSomeData()
      .pipe(
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((data: unknown) => {
        this.data = data;
        this.cdr.detectChanges();
        this.cdr.markForCheck();
        // this.applicationRef.tick(); isn't right!
      });
  }

  public ngAfterViewInit() {
    this.data = [];
    this.cdr.detectChanges();
    this.cdr.markForCheck();
  }

  public extremelyHeavyHandler(): void {
    this.cdr.detach();
    // heavy calculations that are not affecting the CD
    this.ngZone.run(() => {
      // something that will affect CD
    });
    // heavy calculations that are not affecting the CD
    this.cdr.reattach();

    this.ngZone.runOutsideAngular(() => {
      // heavy calculations that are not affecting the CD
    });
  }
}
