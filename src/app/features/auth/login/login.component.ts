import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private router: Router) {}

  login() {
    // TEMP: LocalStorage auth
    localStorage.setItem('user', JSON.stringify({ email: this.email }));
    this.router.navigate(['/dashboard']);
  }
}
