import {
  Component,
  OnInit,
  ViewChild,
  ElementRef,
  ChangeDetectorRef
} from '@angular/core';
import { Link } from '../../link/link.model';
import Chart from 'chart.js/auto';
import { LinkService } from '../../services/link.service';
import { HeaderComponent } from '../../shared/header/header.component';

@Component({
  selector: 'app-stats',
  templateUrl: './stats.component.html',
  styleUrl: './stats.component.css',
  imports: [HeaderComponent],
})
export class StatsComponent implements OnInit {
  @ViewChild('chartCanvas') canvas!: ElementRef;

  links: Link[] = [];
  chart: any;

  totalClicks = 0;
  active = 0;
  expired = 0;
  inactive = 0;

  userId!: number;

  constructor(
    private linkService: LinkService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const userString = localStorage.getItem('user');
    if (!userString) return;

    const user = JSON.parse(userString);
    this.userId = user.id;

    this.loadLinks();
  }

  loadLinks() {
    this.linkService.getByUser(this.userId).subscribe((data) => {
      this.links = data.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      );

      this.processStats();

      this.cdr.detectChanges();

      setTimeout(() => {
        this.renderChart();
      });
    });
  }

  processStats() {
    this.totalClicks = this.links.reduce((acc, l) => acc + l.clicks, 0);

    this.active = this.links.filter((l) => l.isActive).length;

    this.expired = this.links.filter(
      (l) => l.expiresAt && new Date(l.expiresAt) < new Date()
    ).length;

    this.inactive = this.links.length - this.active;
  }

  renderChart() {
    if (!this.canvas) return;

    if (this.chart) this.chart.destroy();

    this.chart = new Chart(this.canvas.nativeElement, {
      type: 'bar',
      data: {
        labels: ['Total', 'Ativos', 'Inativos', 'Expirados', 'Cliques'],
        datasets: [
          {
            label: 'Estatísticas',
            data: [
              this.links.length,
              this.active,
              this.inactive,
              this.expired,
              this.totalClicks,
            ],
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
      },
    });
  }
}