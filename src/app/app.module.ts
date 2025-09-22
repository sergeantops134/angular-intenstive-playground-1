import { NgModule } from "@angular/core";
import { AppComponent } from "./app.component";
import { RouterModule } from "@angular/router";
import { CounterComponent } from "./counter/counter.component";

@NgModule({
  declarations: [
    // AppComponent,
    // CounterComponent,
    // CounterControlsComponent,
    // CoolDirective
    // CoolPipe
  ],
  providers: [],

  imports: [
    RouterModule.forRoot([]),
    RouterModule.forChild([
      { path: '', component: AppComponent },
      { path: 'counter', component: CounterComponent },
    ])
  ],
  exports: [
    // AppComponent,
    // CoolDirective
    // CoolPipe
  ],
  bootstrap: [
    // AppComponent
  ],
})
export class AppModule {}

@NgModule({
  declarations: [
    // SomeComponent,
  ],
  imports: [AppModule],
})
export class AnotherModule {}
