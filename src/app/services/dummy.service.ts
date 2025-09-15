import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from "rxjs";

@Injectable({
  providedIn: 'root',
  // providedIn: 'any',
  // providedIn: 'platform'
})
export class DummyService {
  public _dummyData: BehaviorSubject<number> = new BehaviorSubject<number>(0);

  // private readonly myDep = inject(MyDep);

  public get dummyData$(): Observable<number> {
    return this._dummyData.asObservable();
  }

  public get dummyData(): number {
    return this._dummyData.getValue();
  }

  public dummyMethod(): void {
    console.log('DummyService.dummyMethod()');
    this._dummyData.next(this.dummyData + 1);
  }
}
