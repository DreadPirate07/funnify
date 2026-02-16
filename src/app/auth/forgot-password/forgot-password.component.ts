import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule
  ],
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent {

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
  private router: Router) {}

  forgotForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]]
  });

  onSubmit() {
  if (this.forgotForm.valid) {

    const email = this.forgotForm.value.email;

    this.auth.getUserByEmail(email!)
      .subscribe(users => {

        if (users.length > 0) {
          // Navigate to reset page with user id
          this.router.navigate(['/reset-password', users[0].id]);
          console.log(users[0].id);
        } 
        else {
          alert("Email not found!");
        }

      });
  }
}

}
