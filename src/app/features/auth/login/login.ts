import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth';
import { LoginPayload } from '../../../shared/models/api.models';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
})
export class LoginComponent {
  private authService = inject(AuthService);
  
  loginMethod = signal<'email' | 'document' | 'otp'>('email');
  otpStep = signal<'request' | 'verify'>('request');
  notificationMessage = signal<string>('');
  
  credentials = {
    email: '',
    document: '',
    password: '',
    otpDestination: '',
    otpChannel: 'email' as 'email' | 'sms' | 'whatsapp',
    otpCode: ''
  };

  setLoginMethod(method: 'email' | 'document' | 'otp') {
    this.loginMethod.set(method);
    this.otpStep.set('request');
    this.notificationMessage.set('');
  }

  onSubmit() {
    let payload: LoginPayload;

    if (this.loginMethod() === 'email') {
      payload = { email: this.credentials.email, password: this.credentials.password };
      this.authService.login(payload).subscribe({ error: (err) => this.handleError(err.message) });
    } else if (this.loginMethod() === 'document') {
      payload = { document: this.credentials.document, password: this.credentials.password };
      this.authService.login(payload).subscribe({ error: (err) => this.handleError(err.message) });
    } else if (this.loginMethod() === 'otp' && this.otpStep() === 'verify') {
      this.authService.loginWithOtp({ otpCode: this.credentials.otpCode }).subscribe({ error: (err) => this.handleError(err.message) });
    }
  }

  requestOtp() {
    this.notificationMessage.set('');
    const notificationData = {
      channel: this.credentials.otpChannel,
      destination: this.credentials.otpDestination
    };

    this.authService.requestOtp(notificationData).subscribe({
      next: () => {
        this.otpStep.set('verify');
        this.notificationMessage.set(`Código enviado a ${this.credentials.otpDestination}`);
      },
      error: (err) => this.handleError('Error al enviar el código. Verifique el destino.')
    });
  }
  
  private handleError(message: string) {
    this.notificationMessage.set(message);
    console.error(message);
  }
}