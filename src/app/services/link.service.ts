import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Link } from '../link/link.model';

@Injectable({
  providedIn: 'root'
})
export class LinkService {

  private api = 'http://localhost:8080/links';

  constructor(private http: HttpClient) {}

  getByUser(userId: number): Observable<Link[]> {
    return this.http.get<Link[]>(`${this.api}/user/${userId}`);
  }

  delete(id: string) {
    return this.http.delete(`${this.api}/${id}`);
  }
}