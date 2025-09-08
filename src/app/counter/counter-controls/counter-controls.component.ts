import { Component, ContentChild, TemplateRef } from '@angular/core';
import { NgComponentOutlet, NgTemplateOutlet } from "@angular/common";

@Component({
  selector: 'app-counter-controls',
  standalone: true,
  imports: [
    NgComponentOutlet,
    NgTemplateOutlet
  ],
  templateUrl: './counter-controls.component.html',
  styleUrl: './counter-controls.component.scss'
})
export class CounterControlsComponent {
  @ContentChild('p') public label!: TemplateRef<unknown>;

  public dummyMethod(): void {
    console.log('CounterControlsComponent.dummyMethod()');
  }
}
