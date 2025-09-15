import {
  ChangeDetectionStrategy,
  Component,
  Inject,
  inject,
  InjectionToken,
  OnInit,
  Optional,
  Self
} from '@angular/core';
import { CounterComponent } from "./counter/counter.component";
import { DatePipe } from "@angular/common";
import { DummyService } from "./services/dummy.service";

const injectionToken = new InjectionToken('injectionToken');

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CounterComponent,
    DatePipe,
    // CoolDirective
    // CoolPipe
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    DummyService, // useClass
    // { // the same as above, but unwanted
    //   provide: DummyService,
    //   useClass: DummyService
    // }
    {
      provide: injectionToken,
      useExisting: DummyService
    },
    {
      provide: DummyService,
      useFactory: () => {
        return Math.random() > 0.5 ? new DummyService() : {};
      }
    },
    {
      provide: DummyService,
      useValue: {
        dummyMethod: () => {
          console.log('DummyService.dummyMethod()');
        }
      }
    },
    {
      provide: injectionToken,
      useValue: 'A very long string'
    }
  ],
  viewProviders: [

  ]
})
export class AppComponent implements OnInit {
  public title: string = 'angular-intensive-playground';
  public initialValueForFirstCounter: number = 10;

  private readonly dummyService: DummyService | null = inject(DummyService, {
    optional: true,
    self: true
  });
  // @ts-ignore
  private readonly dummyService1: DummyService = inject(DummyService, {
    skipSelf: true,
  });
  // @ts-ignore
  private readonly dummyService2: DummyService = inject(injectionToken, {
    host: true,
  });
  // private readonly dummyService: DummyService = new DummyService(); incorrect!

  constructor(
    @Inject(injectionToken) private readonly someDate: string,
    @Optional() @Self() private readonly datePipe: DatePipe
  ) { // OUTDATED!
  }


  public ngOnInit(): void {
    console.log('AppComponent.ngOnInit()');
    this.dummyService?.dummyMethod();
  }

  public doSomething(): void {
    console.log('AppComponent.doSomething()');
  }

  public onCounterContainerClicked(event: MouseEvent): void {

  }
}
