import { Component, DestroyRef, inject, OnDestroy, OnInit } from '@angular/core';
import {
  BehaviorSubject,
  bufferTime,
  catchError, debounceTime, delay, distinctUntilChanged, EMPTY, filter,
  finalize, first, forkJoin,
  from,
  fromEvent,
  interval, map, merge,
  Observable,
  of, retry,
  Subscriber,
  Subscription, take, tap,
  throwError,
  timer
} from "rxjs";
import { HttpClient, provideHttpClient } from "@angular/common/http";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";

@Component({
  selector: 'app-rxjs-showcase',
  standalone: true,
  imports: [],
  providers: [provideHttpClient()],
  templateUrl: './rxjs-showcase.component.html',
  styleUrl: './rxjs-showcase.component.scss'
})
export class RxjsShowcaseComponent implements OnInit, OnDestroy {
  public someData$: Observable<number> | null = null;
  public subscription: Subscription | null = null;

  // to be in the service
  public get counter$(): Observable<number> {
    return this.counterSubject$.asObservable();
  }

  public get counter(): number {
    return this.counterSubject$.value;
  }

  public set counter(value: number) {
    this.counterSubject$.next(value);
  }

  private counterSubject$ = new BehaviorSubject<number>(0);
  // -----------


  private httpClient: HttpClient = inject(HttpClient);
  private destroyRef: DestroyRef = inject(DestroyRef);

  public ngOnInit(): void {
    this.httpClient
      .get('https://jsonplaceholder.typicode.com/todos/1')
      .pipe(
        retry(2),
        map((response: any) => response.id),
        takeUntilDestroyed(this.destroyRef),
      )
    .subscribe((data) => {
      console.log('data', data);
    })


    this.someData$ = new Observable<number>((subscriber: Subscriber<number>) => {
      // setTimeout(() => {
      //   subscriber.next(Math.random() * 100);
      // }, 1000);
      // setTimeout(() => {
      //   subscriber.next(Math.random() * 50);
      //   subscriber.complete();
      // }, 2000);
      // subscriber.error();

      subscriber.next(1);
      subscriber.next(2);
      subscriber.next(3);

      fetch('https://jsonplaceholder.typicode.com/todos/1')
        .then((response) => response.json())
        .then((data) => {
          subscriber.next(data.id);
        })
        .catch((error) => {
          subscriber.error(error);
        })
        .finally(() => {
          subscriber.complete();
        });
    });

    this.subscription = this.someData$.subscribe({
      next: (value) => {
        console.log('someData$.subscribe.next()', value);
      },
      error: (error) => {
        console.log('someData$.subscribe.error()', error);
      },
      complete: () => {
        console.log('someData$.subscribe.complete()');
      }
    });

    this.subscription.add(this.someData$
      .pipe(
        catchError(() => {
          console.error('someData$?.pipe(catchError())');
          return of(0);
          // return new Observable((sub) => sub.next(0));
        }),
        finalize(() => {
          console.log('someData$?.pipe(finalize())');
        })
      )
      .subscribe((value: number) => {
        console.log('someData$?.subscribe()', value);
      }));


  }

  // of
  // from
  // fromEvent
  // timer
  // interval
  // throwError
  public creationOperators(): void {
    const obs1 = of(1, 2, 3);
    const obs2 = from([1, 2, 3]);
    const obs3 = from(new Promise((resolve) => {}));
    const obs4 = fromEvent(document, 'click');
    const obs5 = timer(1000);
    const obs6 = interval(1000);
    const obs7 = throwError(() => new Error('some error'));
  }

  // forkJoin
  // merge
  public joinCreationOperators(): void {
    const stream1 = timer(1000);
    const stream2 = timer(2000);

    // { stream1: stream1, stream2: stream2 }
    forkJoin([stream1, stream2]).subscribe((values: number[]) => {
      console.log('forkJoin', values);
    });

    merge(stream1, stream2).subscribe(
      (value: number) => {
        console.log('merge', value);
      }
    );
  }

  // bufferTime
  // map
  public transformOperators(): void {
    interval(500)
      .pipe(
        bufferTime(4000),
        map((value: number[]) => {
          console.log('map', value);
          return value.join();
        })
      )
      .subscribe((value: string) => {
        console.log('transformOperators', value);
      })
  }

  // debounceTime
  // distinctUntilChanged
  // filter
  // first
  // skip
  // take
  public filteringOperators(): void {
    interval(50)
      .pipe(
        debounceTime(1000),
        distinctUntilChanged(),
        filter((value) => value % 2 === 0),
      )
      .subscribe(
        (value: number) => {
          console.log('filteringOperators', value);
        }
      );

    interval(500)
      .pipe(
        // first(),
        skip(2),
        take(3),
      )
      .subscribe(
        (value: number) => {
          console.log('filteringOperators', value);
        }
      )
  }

  // tap
  // delay
  public utilityOperators(): void {
    interval(1000)
      .pipe(
        tap((value: number) => {
          console.log('utilityOperators1', value);
          return value + 42;
        }),
        delay(300),
        tap((value: number) => {
          console.log('utilityOperators2', value);
        })
      )
      .subscribe();
  }

  // catchError
  // retry
  public errorHandlingOperators(): void {
    interval(1000)
    .pipe(
        map(() => {
          if (Math.random() > 0.5) {
            throw new Error('some error');
          }
        }),
        catchError((error) => {
          console.error('errorHandlingOperators', error);
          // return of(0);
          // return;  is not right
          // return EMPTY; is a popular solution
          return throwError(() => error);
        }),
        retry({ // count = Infinity
          delay: 5000
        })
      )
      .subscribe((value: number) => {
        console.log('errorHandlingOperators', value);
      })
  }


  public ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
}
