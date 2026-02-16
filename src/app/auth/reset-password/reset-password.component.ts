import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule
  ],
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent {

  userId!: string;

  constructor(
    private route: ActivatedRoute,
    private auth: AuthService,
    private router: Router,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      alert("Invalid reset request");
      this.router.navigate(['/forgot-password']);
      return;
    }

    this.userId = id;  
    console.log("Resetting password for user ID:", this.userId);
  }

  resetForm = this.fb.group({
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', Validators.required]
  });

  onSubmit(): void {

    if (!this.userId) {
      alert("Invalid user ID");
      return;
    }

    if (this.resetForm.invalid) {
      return;
    }

    const { password, confirmPassword } = this.resetForm.value;

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    this.auth.updatePassword(this.userId, password!, confirmPassword!)
      .subscribe({
        next: () => {
          alert("Password updated successfully!");
          this.router.navigate(['/login']);
        },
        error: (err) => {
          console.error("Update failed:", err);
          alert("Something went wrong while updating password.");
        }
      });
  }
}
