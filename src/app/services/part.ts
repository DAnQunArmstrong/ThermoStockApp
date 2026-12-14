import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Part } from '../models/part.model';

@Injectable({
  providedIn: 'root'
})
export class PartService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api/parts';

  getParts(search?: string): Observable<Part[]> {
    const url = search ? `${this.apiUrl}?search=${encodeURIComponent(search)}` : this.apiUrl;
    return this.http.get<Part[]>(url);
  }

  getPartById(id: number): Observable<Part> {
    return this.http.get<Part>(`${this.apiUrl}/${id}`);
  }

  createPart(part: Part): Observable<any> {
    return this.http.post<any>(this.apiUrl, part);
  }

  updatePart(id: number, part: Part): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, part);
  }

  deletePart(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
