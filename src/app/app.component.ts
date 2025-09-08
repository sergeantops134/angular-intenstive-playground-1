import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { CounterComponent } from "./counter/counter.component";
import { DatePipe } from "@angular/common";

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
  providers: []
})
export class AppComponent implements OnInit {
  public title: string = 'angular-intensive-playground';

  public initialValueForFirstCounter: number = 10;

  public ngOnInit(): void {
    console.log('AppComponent.ngOnInit()');
  }

  public doSomething(): void {
    console.log('AppComponent.doSomething()');
  }

  public onCounterContainerClicked(event: MouseEvent): void {

  }
}
