import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
  imports: [RouterLink]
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
