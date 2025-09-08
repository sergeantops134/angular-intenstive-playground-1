import { NgModule } from "@angular/core";
import { AppComponent } from "./app.component";

@NgModule({
  declarations: [
    // AppComponent,
    // CounterComponent,
    // CounterControlsComponent,
    // CoolDirective
    // CoolPipe
  ],
  providers: [],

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
