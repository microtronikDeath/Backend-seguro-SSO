import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { User } from '../../../shared/models/api.models';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
})
export class RegisterComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  user: Omit<User, 'id'> = {
    username: '', document: '', email: '', password: '',
  };

  onSubmit() {
    this.authService.register(this.user).subscribe({
      next: () => this.router.navigate(['/auth/login']),
      error: (err) => console.error('Registration failed', err)
    });
  }
}