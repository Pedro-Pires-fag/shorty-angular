import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../shared/header/header.component';
import { LinkListComponent } from '../link/link.component/link.component';
import { LinkService } from '../services/link.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  imports: [FormsModule, HeaderComponent, LinkListComponent],
})
export class HomeComponent {
  originalUrl: string = '';
  urls: { original: string; short: string }[] = [];
  showForm = false;
  userId: number = 0;

  constructor(private linkService: LinkService) {}

  encurtar() {
    if (!this.originalUrl) return;

    this.newLink.originalUrl = this.originalUrl;
    this.showForm = true;
  }

  copiar(url: string) {
    navigator.clipboard.writeText(url);
    alert('URL copiada!');
  }

  newLink: any = {
    originalUrl: '',
    title: '',
    expiresAt: null,
  };

  salvar() {
    const payload = {
      ...this.newLink,
      userId: 1,
      isActive: true,
      clicks: 0,
    };

    this.showForm = false;

    this.linkService.create(payload).subscribe({
      next: () => {

        this.linkService.notifyLinkCreated();
      },
    });
  }

  cancelar() {
    this.showForm = false;
  }

  ngOnInit() {
  const userString = localStorage.getItem('user');
  if (!userString) return;

  const user = JSON.parse(userString);
  this.userId = user.id;
}
}
