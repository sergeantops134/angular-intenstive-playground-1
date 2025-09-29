import { Component, ContentChild, TemplateRef } from '@angular/core';
import { NgComponentOutlet, NgForOf, NgIf, NgTemplateOutlet } from "@angular/common";
import { TooltipComponent } from "./tooltip/tooltip.component";

@Component({
    selector: 'app-counter-controls',
    imports: [
        NgComponentOutlet,
        NgTemplateOutlet,
        NgIf,
        NgForOf,
        TooltipComponent
    ],
    templateUrl: './counter-controls.component.html',
    styleUrl: './counter-controls.component.scss'
})
export class CounterControlsComponent {
  @ContentChild('p') public label!: TemplateRef<unknown>;

  public users: { name: string, age: number }[] = [
    {
      name: 'Andrew',
      age: 25
    },
    {
      name: 'John',
      age: 30
    },
    {
      name: 'Mary',
      age: 28
    }
  ];

  public dummyMethod(): string {
    console.log('CounterControlsComponent.dummyMethod()');

    return 'some value';
  }

  public trackByFn(user: { name: string, age: number }): string {
    return user.name;
  }
}
