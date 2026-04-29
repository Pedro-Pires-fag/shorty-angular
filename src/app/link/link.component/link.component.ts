import { ChangeDetectorRef, Component, Input, input, OnInit } from '@angular/core';
import { LinkService } from '../../services/link.service';
import { Link } from '../link.model';

@Component({
  selector: 'app-link',
  templateUrl: './link.component.html',
  styleUrl: './link.component.css',
})
export class LinkListComponent implements OnInit {
  links: Link[] = [];
  loaded = false;
  @Input({required: true}) userId!: number;
  constructor(
    private linkService: LinkService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.loadLinks();

    this.linkService.linkCreated$.subscribe(() => {
      setTimeout(() => {
        this.loadLinks();
      });
    });
  }

  loadLinks() {
    this.linkService.getByUser(this.userId).subscribe((data) => {
      this.links = data.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );

      this.loaded = true;
      this.cdr.detectChanges();
    });
  }

  delete(id: string) {
    this.linkService.delete(id).subscribe(() => {
      this.loadLinks();
    });
  }

  isExpired(link: Link): boolean {
    return link.expiresAt ? new Date(link.expiresAt) < new Date() : false;
  }
}
