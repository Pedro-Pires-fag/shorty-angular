import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Login } from './login.model';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {

  constructor(private authService: AuthService, private router: Router){}

  showPassword = false;

  login: Login = {
    
    username: '',
    email: '',
    password: ''
  };

  @Output() sendLogin = new EventEmitter<Login>();

onSubmit() {
  this.authService.login(this.login).subscribe({
    next: (response) => {
      
      this.authService.setUser(response);

      localStorage.setItem('auth', 'true');

      this.router.navigate(['/home']);
    },
    error: (err) => {
      if (err.status === 401) 
        console.log('Credenciais inválidas');
    }
  });
}
}
