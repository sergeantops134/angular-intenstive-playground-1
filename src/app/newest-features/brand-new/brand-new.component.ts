import {
  Component,
  computed, DestroyRef,
  effect,
  EffectRef, inject,
  linkedSignal, OnInit,
  resource,
  Signal,
  signal,
  WritableSignal
} from '@angular/core';
import { interval, takeUntil } from "rxjs";
import { takeUntilDestroyed, toSignal } from "@angular/core/rxjs-interop";

@Component({
    selector: 'app-brand-new',
    imports: [],
    templateUrl: './brand-new.component.html',
    styleUrl: './brand-new.component.scss'
})
export class BrandNewComponent implements OnInit {
  public countSig: WritableSignal<number> = signal(0);
  public anotherCountSig: WritableSignal<number> = signal(0);
  public doubledCountSig: Signal<number> = computed(() => this.countSig() * 2);
  public countEffect: EffectRef = effect(() => {
    console.log(this.countSig());
    console.log(this.doubledCountSig());
  });
  public unwantedEffect: EffectRef = effect(() => {
    this.anotherCountSig.set(this.countSig());
  }, {
    allowSignalWrites: true
  });
  public linkedCountSig: WritableSignal<number> = linkedSignal({
    source: () => this.countSig(),
    computation: (val) => val * 3
  });
  public anotherLinkedCountSig: WritableSignal<number> = linkedSignal(() => this.countSig() * 4);

  public arraySig: WritableSignal<number[]> = signal([1,2,3,4,5]);

  public todoResource = resource({
    params: () => ({ id: this.countSig() }),
    loader: ({ id }) =>
      fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
        .then((response: Response) => response.json())
  });

  private readonly destroyRef: DestroyRef = inject(DestroyRef);

  public ngOnInit(): void {
    const newSignal = toSignal(interval(1000)
      .pipe(
        // takeUntil(this.destroy$)
        takeUntilDestroyed(this.destroyRef)
      ));

    effect(() => {
      console.log(this.countSig());
    });

    this.unwantedEffect.destroy();

    this.countSig.set(10);
    this.countSig.update((value) => value + 1);
    this.countSig.update((value) => value - 1);
    console.log(this.countSig());

    this.linkedCountSig.set(10); // 10
    this.countSig.set(100); // linkedCountSig = 300
  }
}
