import { Router, Routes } from '@angular/router';
import { AppComponent } from "./app.component";
import { HomeComponent } from "./home/home.component";
import { RxjsShowcaseComponent } from "./rxjs-showcase/rxjs-showcase.component";
import { CounterComponent } from "./counter/counter.component";
import { inject } from "@angular/core";
import { DummyService } from "./services/dummy.service";
import { map, Observable, of, tap } from "rxjs";
import {
  ChangeDetectionPlaygroundComponent
} from "./change-detection-playground/change-detection-playground.component";

// @ts-ignore
// @ts-ignore
export const routes: Routes = [
  {
    path: '',
    component: AppComponent
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home'
  },
  {
    path: 'home',
    component: HomeComponent,
    resolve: {
      users: () => of({ name: 'John Doe' }),
    },
    data: {
      name: 'John Doe'
    },
    canActivate: [() => {
      return of({ name: 'John Doe' })
        .pipe(
          tap(), // assign to some service,
          map(() => true)
        )
    }],
  },
  {
    path: 'users',
    canActivate: [() => {
      const access = !!inject(DummyService).dummyData;

      if (access) {
        return access;
      }

      inject(Router).navigate(['/']);

      return false;
    }, () => true],
    canDeactivate: [() => {
      const modalResult = of(false);

      return modalResult;
    }],
    canActivateChild: [() => false],
    canMatch: [() => true],
    canLoad: [() => true],
    // @ts-ignore
    loadComponent: () => import('counter/counter.component').then(m => m.CounterComponent),
    // @ts-ignore
    loadChildren: () => import('app.module').then(m => m.AppModule),
    // @ts-ignore
    loadChildren: () => import('lazy-standalone.routes').then(m => m.lazyStandalones),
    children: [
      {
        // @ts-ignore not correct!
        loadComponent: () => import('counter/counter.component').then(m => m.CounterComponent),
      }
    ]
  },
  {
    path: 'users/:id/', // /users/42
    // component: UserComponent,
  },
  {
    path: 'users/:id/:role', // /users/42
    // component: UserComponent,
  },
  {
    path: '404',
    canMatch: [() => false],
    component: RxjsShowcaseComponent
  },
  {
    path: '404',
    canMatch: [() => true],
    component: ChangeDetectionPlaygroundComponent
  },
  {
    path: '**',
    redirectTo: '404'
  }
];


