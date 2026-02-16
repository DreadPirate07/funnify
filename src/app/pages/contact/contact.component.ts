
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
})
export class ContactComponent {
  submitted = false;
  successMessage = '';

  model = {
    fullName: '',
    email: '',
    message: '',
  };

  onSubmit(form: NgForm): void {
    this.submitted = true;
    this.successMessage = '';
    if (form.invalid) return;

    this.successMessage = 'Message sent successfully!';
    form.resetForm();
    this.submitted = false;
  }
}
