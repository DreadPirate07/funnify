import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  constructor(
  private fb: FormBuilder,
  private auth: AuthService,
  private router: Router
  ) {}

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    rememberMe: [false]
  });

  onSubmit() {
  if (this.loginForm.valid) {

    const { email, password } = this.loginForm.value;

    this.auth.login(email!, password!)
      .subscribe(users => {

        if (users.length > 0) {
          alert("Login successful!");
          this.router.navigate(['/']);
        } else {
          alert("Invalid credentials");
        }

      });
  }
}

}
