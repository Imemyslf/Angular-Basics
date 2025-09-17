// import {
//   afterNextRender,
//   Component,
//   DestroyRef,
//   inject,
//   viewChild,
// } from '@angular/core';
// import { FormsModule, NgForm } from '@angular/forms';
// import { debounce, debounceTime } from 'rxjs';

// @Component({
//   selector: 'app-login',
//   standalone: true,
//   templateUrl: './login.component.html',
//   styleUrl: './login.component.css',
//   imports: [FormsModule],
// })
// export class LoginComponent {
//   private form = viewChild.required<NgForm>('form');
//   private destroyRef = inject(DestroyRef);

//   constructor() {
//     afterNextRender(() => {
//       const savedForm = window.localStorage.getItem('saved-login-form');

//       if (savedForm) {
//         const { email } = JSON.parse(savedForm);
//         const savedEmail = email;
//         // this.form().setValue({ email: savedEmail, password: '' });
//         setTimeout(() => {
//           this.form().controls['email'].setValue(savedEmail);
//         }, 1);
//       }

//       const subscription = this.form()
//         .valueChanges?.pipe(debounceTime(800))
//         .subscribe({
//           next: (value) => {
//             console.log(value);
//             window.localStorage.setItem(
//               'saved-login-form',
//               JSON.stringify({ email: value.email })
//             );
//           },
//         });

//       this.destroyRef.onDestroy(() => subscription?.unsubscribe());
//     });
//   }
//   onSubmit(formData: NgForm) {
//     if (formData.form.invalid) {
//       return;
//     }
//     const email = formData.value.email;
//     const password = formData.value.password;

//     console.log({
//       email,
//       password,
//     });

//     formData.form.reset();
//   }
// }

import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { debounceTime, of } from 'rxjs';

function mustContainQuestionMark(control: AbstractControl) {
  if (control.value.includes('?')) {
    return null;
  }
  return { doesNotContainQuestionMark: true };
}

function emailIsUnique(control: AbstractControl) {
  if (control.value !== 'test@gmail.com') {
    return of(null);
  }
  return of({ notUnique: true });
}
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
  form = new FormGroup({
    email: new FormControl('', {
      validators: [Validators.email, Validators.required],
      asyncValidators: [emailIsUnique],
    }),
    password: new FormControl('', {
      validators: [
        Validators.minLength(6),
        Validators.required,
        mustContainQuestionMark,
      ],
    }),
  });

  private destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    const savedForm = window.localStorage.getItem('saved-login-form');

    if (savedForm) {
      const { email } = JSON.parse(savedForm);
      setTimeout(() => {
        // this.form.controls['email'].setValue(email);
        this.form.patchValue({ email });
      }, 1);
    }

    const subscription = this.form.valueChanges
      .pipe(debounceTime(800))
      .subscribe({
        next: (value) => {
          window.localStorage.setItem(
            'saved-login-form',
            JSON.stringify({ email: value.email })
          );
        },
      });

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }

  inputIsInvalid(input: 'email' | 'password') {
    return (
      this.form.controls[input].touched &&
      this.form.controls[input].dirty &&
      this.form.controls[input].invalid
    );
  }

  onSubmit() {
    console.log(this.form);
    console.log({
      email: this.form.value.email,
      password: this.form.value.password,
    });
  }
}
