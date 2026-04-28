import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent {
  username = '';

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

   ngOnInit() {
    this.authService.user$.subscribe(user => {
      this.username = user?.username || 'Usuário';
    });
  }
  
  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
