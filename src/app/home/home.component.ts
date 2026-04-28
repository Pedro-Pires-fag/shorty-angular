import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from "../shared/header/header.component";
import { LinkListComponent } from "../link/link.component/link.component";

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  imports: [FormsModule, HeaderComponent, LinkListComponent]
})
export class HomeComponent {
  originalUrl: string = '';
  urls: { original: string; short: string }[] = [];

  encurtar() {
    if (!this.originalUrl) return;

    // Simulação (depois você liga no backend)
    const codigo = Math.random().toString(36).substring(2, 8);
    const shortUrl = `http://localhost:4200/${codigo}`;

    this.urls.push({
      original: this.originalUrl,
      short: shortUrl
    });

    this.originalUrl = '';
  }

  copiar(url: string) {
    navigator.clipboard.writeText(url);
    alert('URL copiada!');
  }
}