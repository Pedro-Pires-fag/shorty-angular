import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { LinkService } from '../../services/link.service';
import { Link } from '../link.model';

@Component({
  selector: 'app-link',
  templateUrl: './link.component.html',
  styleUrl: './link.component.css'
})
export class LinkListComponent implements OnInit {

  links: Link[] = [];
  loaded = false;

  constructor(private linkService: LinkService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadLinks();
  }

loadLinks() {
  this.linkService.getByUser(1).subscribe(data => {
    this.links = data;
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