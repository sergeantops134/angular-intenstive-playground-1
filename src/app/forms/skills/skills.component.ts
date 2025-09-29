import { Component, forwardRef } from '@angular/core';
import {
  ControlValueAccessor,
  FormArray,
  FormControl,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule, ValidationErrors,
  Validator
} from "@angular/forms";

@Component({
    selector: 'app-skills',
    imports: [
        ReactiveFormsModule
    ],
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => SkillsComponent),
            multi: true
        }
    ],
    templateUrl: './skills.component.html',
    styleUrl: './skills.component.scss'
})
export class SkillsComponent implements ControlValueAccessor, Validator {

    public skills: FormArray = new FormArray([
      new FormControl<string>('')
    ]);

    // @ts-ignore
  public onTouch: () => void;
    // @ts-ignore
  public onChange: (value: string[]) => void;

  public addSkill(): void {
    this.skills.push(new FormControl<string>(''));
  }

  public registerOnChange(fn: (value: string[]) => void): void {
    this.onChange = fn;
  }

  public registerOnTouched(fn: () => void): void {
    this.onTouch = fn;
  }

  public validate(): ValidationErrors | null {
    // return {
    //   error: true
    // }

    return null;
  }

  public writeValue(value: string[]): void {
    this.skills.clear();
    value.forEach((skill) => {
      this.skills.push(new FormControl(skill));
    });
  }
}
