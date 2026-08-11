import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  base = 'http://localhost:4000/api';
  constructor(private http: HttpClient) {}

  list() : Observable<any>{
    return this.http.get(`${this.base}/downloads`);
  }

  get(id: string) : Observable<any>{
    return this.http.get(`${this.base}/download/${id}`);
  }

  dashboard() : Observable<any>{
    return this.http.get(`${this.base}/dashboard`);
  }

  startDownload(id: string) : Observable<any>{
    return this.http.post(`${this.base}/download/${id}`, {});
  }
}
