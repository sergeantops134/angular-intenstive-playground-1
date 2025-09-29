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
import { SophisticatedEntityModel } from "./models/showacse.model";
import { RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";
import { RxjsShowcaseComponent } from "./rxjs-showcase/rxjs-showcase.component";
import {
  ChangeDetectionPlaygroundComponent
} from "./change-detection-playground/change-detection-playground.component";

const injectionToken = new InjectionToken('injectionToken');

@Component({
    selector: 'app-root',
    imports: [
        CounterComponent,
        DatePipe,
        RouterOutlet,
        RxjsShowcaseComponent,
        ChangeDetectionPlaygroundComponent,
        RouterLink,
        RouterLinkActive,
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
    viewProviders: []
})
export class AppComponent implements OnInit {
  public title: string = 'angular-intensive-playground';
  public initialValueForFirstCounter: number = 10;
  // @ts-ignore
  private sophisticatedEntityModel: SophisticatedEntityModel;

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

    // getting some sophisticated data
    this.sophisticatedEntityModel = new SophisticatedEntityModel({
      someProp1: 34,
      someProp2: 5,
      someProp3: 2,
      someProp4: 91
    })
  }

  public doSomething(): void {
    console.log('AppComponent.doSomething()');
    // updating some sophisticated data
    this.sophisticatedEntityModel.setImportantInfo(42);
  }

  public onCounterContainerClicked(event: MouseEvent): void {
    // reading transformed (prepared) data
    console.log(this.sophisticatedEntityModel.getImportantInfo());;
  }
}
