import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

@Injectable({ providedIn: 'root' })
export abstract class GenericService<T> {
  protected http = inject(HttpClient);
  protected abstract url: string;

  findAll() { return this.http.get<T[]>(this.url); }

  findAllPaged(page: number, size: number) {
    return this.http.get<PageResponse<T>>(`${this.url}?page=${page}&size=${size}`);
  }

  findById(id: number) { return this.http.get<T>(`${this.url}/${id}`); }
  save(t: T) { return this.http.post<T>(this.url, t); }
  update(id: number, t: T) { return this.http.put<T>(`${this.url}/${id}`, t); }
  delete(id: number) { return this.http.delete(`${this.url}/${id}`); }
}