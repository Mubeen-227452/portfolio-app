import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import emailjs from '@emailjs/browser'; 

@Component({
  selector: 'app-contact',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
contactForm: FormGroup;
  isSubmitting = false;

  constructor(private fb: FormBuilder) {
    // ✅ Initialize the form inside the constructor
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.isSubmitting = true;

      emailjs.send(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID',
        this.contactForm.value,
        'YOUR_USER_ID'
      )
      .then(() => {
        alert('Message sent successfully!');
        this.contactForm.reset();
        this.isSubmitting = false;
      })
      .catch((error) => {
        alert('Failed to send message, please try again later.');
        console.error('EmailJS error:', error);
        this.isSubmitting = false;
      });

    } else {
      this.contactForm.markAllAsTouched();
    }
  }
}
