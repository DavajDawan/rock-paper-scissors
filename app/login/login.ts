


import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SessionService } from '../services/session/session';
import { CommonModule } from '@angular/common';;

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})

// Reactive form for login
export class LoginComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private session: SessionService,
    private router: Router
  ) {
    // Initialize login form with basic username validation
    this.form = this.fb.group({
      username: [
        '',
        [Validators.required, Validators.minLength(3), Validators.pattern(/^[a-zA-Z0-9_]+$/)]
      ]
    });
  }

    // Handle login submission
  submit() {
    if (this.form.valid) {
      const username = this.form.value['username']!;

       // Store user session
      this.session.login(username);

      // Redirect to the game view after successful login
      this.router.navigate(['/game']);
    }
  }
}