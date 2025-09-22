import { Routes } from "@angular/router";
import { CounterComponent } from "./counter/counter.component";

export const lazyStandalones: Routes = [
  { path: 'profile', component: CounterComponent },
  { path: 'guest', component: CounterComponent },
]
