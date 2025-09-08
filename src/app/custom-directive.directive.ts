import { Directive, HostListener, Input, OnChanges, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[customNgIf], [invertedCustomNgIf]',
  standalone: true
})
export class CustomDirectiveDirective implements OnChanges {
  @Input() public customNgIf: boolean = true;
  @Input() public invertedCustomNgIf: boolean = false;

  constructor(
    private readonly viewContainerRef: ViewContainerRef,
    private readonly templateRef: TemplateRef<unknown>,
  ) { }

  public ngOnChanges(): void {
    if (!this.customNgIf) {
      this.viewContainerRef.clear();
      return;
    }

    this.viewContainerRef.createEmbeddedView(this.templateRef);

    // this.viewContainerRef.createComponent();
  }

  @HostListener('click')
  public onClick(): void {
    console.log('CustomDirectiveDirective.onClick()');
  }

}
