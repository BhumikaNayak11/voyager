import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule, NgModel, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule,FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';

  constructor(private router: Router) {}

  signup() {
    // TEMP: LocalStorage auth
    localStorage.setItem(
      'user',
      JSON.stringify({ name: this.name, email: this.email })
    );
    this.router.navigate(['/dashboard']);
  }
}
