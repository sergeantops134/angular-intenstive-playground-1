import { Component, computed, effect, EffectRef, Signal, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-brand-new',
  standalone: true,
  imports: [],
  templateUrl: './brand-new.component.html',
  styleUrl: './brand-new.component.scss'
})
export class BrandNewComponent {
  public countSig: WritableSignal<number> = signal(0);
  public doubledCountSig: Signal<number> = computed(() => this.countSig() * 2);
  public countEffect: EffectRef = effect(() => {
    console.log(this.countSig());
  });
}
