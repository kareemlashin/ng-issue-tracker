import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import type { Issue } from '../models/issue.model';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../evnvirements/evnvirements.dev';

@Injectable({ providedIn: 'root' })
export class IssuesService {
  private readonly baseUrl = `${environment.apiUrl}/issues`;

  constructor(private http: HttpClient) {}

  list(params?: any): Observable<Issue[]> {
    const q = {
      q: params?.q || undefined,
      status: params?.status || undefined,
      page: params?._page || 1,
      limit: params?._limit || 10,
      sort: params?._sort || 'createdAt',
      order: params?._order || 'desc'
    };

    // Create HttpParams dynamically
    let httpParams = new HttpParams();
    Object.entries(q).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        httpParams = httpParams.set(key, String(value));
      }
    });


    return this.http.get<Issue[]>(this.baseUrl, { params: httpParams });
  }

  get(id: string | number): Observable<Issue> {
    return this.http.get<Issue>(`${this.baseUrl}/${id}`);
  }

  create(issue: Partial<Issue>): Observable<Issue> {
    return this.http.post<Issue>(this.baseUrl, issue);
  }

  update(id: string | number, issue: Partial<Issue>): Observable<Issue> {
    return this.http.put<Issue>(`${this.baseUrl}/${id}`, issue);
  }

  delete(id: string | number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
