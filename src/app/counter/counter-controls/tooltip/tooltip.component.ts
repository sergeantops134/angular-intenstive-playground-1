import { Component, Input, TemplateRef } from '@angular/core';
import { NgSwitch, NgSwitchCase, NgSwitchDefault, NgTemplateOutlet } from "@angular/common";
import { CustomDirectiveDirective } from "../../../custom-directive.directive";

@Component({
    selector: 'app-tooltip',
    imports: [
        NgTemplateOutlet,
        NgSwitch,
        NgSwitchCase,
        NgSwitchDefault,
        CustomDirectiveDirective
    ],
    templateUrl: './tooltip.component.html',
    styleUrl: './tooltip.component.scss'
})
export class TooltipComponent {
  // @ts-ignore
  @Input() public text: TemplateRef<unknown>;
  @Input() public type: 'info' | 'warning' = 'info';
}
