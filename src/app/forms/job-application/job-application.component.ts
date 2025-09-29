import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import {
  AbstractControl, FormArray,
  FormControl,
  FormControlName,
  FormGroup,
  FormRecord,
  ReactiveFormsModule, ValidationErrors,
  ValidatorFn,
  Validators
} from "@angular/forms";
import { takeUntil } from "rxjs";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { SkillsComponent } from "../skills/skills.component";

interface IJobApplicationForm {
  jobName: FormControl<string>;
  age: FormControl<number>;
  cv: FormControl<string>;
  skills: FormControl<string[]>;
}

interface IJobApplicationFormValue {
  jobName: string;
  age: number;
  cv: string;
  skills: string[];
}

const myValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const jobForm: FormGroup<IJobApplicationForm> = control;

  const value = jobForm.value.jobName + ' ' + jobForm.cv;

  const validationResult: boolean = value.length > 15;

  if (validationResult) {
    return null;
  }

  // group specific
  jobForm.controls.cv.setErrors({
    minLengthCombined: 15
  });

  return {
    minLengthCombined:  15
  };
}

@Component({
  selector: 'app-job-application',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    SkillsComponent
  ],
  templateUrl: './job-application.component.html',
  styleUrl: './job-application.component.scss'
})
export class JobApplicationComponent implements OnInit {
    public jobForm: FormGroup<IJobApplicationForm> = new FormGroup<IJobApplicationForm>({
      jobName: new FormControl<string>('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(2)]
        // asyncValidators: [Validators.composeAsync]
      }),
      age: new FormControl<number>(18, {
        nonNullable: true,
        validators: [Validators.required, Validators.min(18)]
      }),
      cv: new FormControl<string>('', {
        nonNullable: true,
        validators: [Validators.required, Validators.maxLength(500)]
      }),
      skills: new FormControl<string[]>([''])
    }, [myValidator]);

    public haveNoCvControl: FormControl<boolean> = new FormControl(false, { nonNullable: true });

    private readonly destroyRef: DestroyRef = inject(DestroyRef);

    public ngOnInit(): void {
      this.jobForm.controls.jobName.setValue('Developer');
      // this.jobForm.setValue({});
      this.jobForm.patchValue({
        jobName: 'Developer',
        cv: 'I am a developer'
      });

      this.haveNoCvControl.valueChanges
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe((haveNoCv: boolean) => {
          if (haveNoCv) {
            this.jobForm.controls.cv.clearValidators();
          } else {
            this.jobForm.controls.cv.setValidators([Validators.required, Validators.maxLength(500)]);
          }

          this.jobForm.updateValueAndValidity();
        });
    }

    public readValue(): void {
      console.log(this.jobForm.value);
      // @ts-ignore
      this.jobForm.valueChanges.subscribe((value: IJobApplicationFormValue) => {
        console.log(value);
      });
    }

    public checkStatus(): void {
      console.log(this.jobForm.status);
      this.jobForm.statusChanges.subscribe((value) => {
        console.log(value);
      });

      console.log(this.jobForm.untouched);
      console.log(this.jobForm.touched);
      console.log(this.jobForm.pristine);
      console.log(this.jobForm.dirty);
      console.log(this.jobForm.pending);
    }
}
