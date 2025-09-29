import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input, OnInit,
  Output,
  ViewChild
} from '@angular/core';
import { CounterControlsComponent } from "./counter-controls/counter-controls.component";
import { NgClass, NgOptimizedImage, NgStyle } from "@angular/common";

@Component({
    selector: 'app-counter',
    imports: [
        CounterControlsComponent,
        NgClass,
        NgStyle,
        NgOptimizedImage
    ],
    templateUrl: './counter.component.html',
    styleUrl: './counter.component.scss'
})
export class CounterComponent implements AfterViewInit, OnInit {
  @Input() public initialCounterValue: number = 0;
  @Output() public reachedTen: EventEmitter<void> = new EventEmitter<void>();

  // @ts-ignore
  public counterValue: number;
  public counterClass: string = 'counter';
  public isButtonPrimary: boolean = true;

  @ViewChild('counter') public counter!: ElementRef;
  @ViewChild('controls') public controls!: CounterControlsComponent;

  public ngOnInit(): void {
    this.counterValue = this.initialCounterValue;
  }

  public ngAfterViewInit(): void {
    // this.counter.nativeElement.textContent = '100';
    this.controls.dummyMethod();
    this.reachedTen.emit();
  }

  @HostListener('window:scroll', ['$event'])
  public onScroll(): void {
    console.log('CounterComponent.onScroll()');
  }

  protected readonly fdescribe = fdescribe;
}
