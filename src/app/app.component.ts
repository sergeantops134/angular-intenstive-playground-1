import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { CounterComponent } from "./counter/counter.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CounterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: []
})
export class AppComponent implements OnInit {
  public title: string = 'angular-intensive-playground';

  public ngOnInit(): void {
    console.log('AppComponent.ngOnInit()');
  }

  public doSomething(): void {
    console.log('AppComponent.doSomething()');
  }
}
