import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Item } from '../pipe-async/pipe-async.model';

@Injectable({
  providedIn: 'root'
})
export class AsyncServiceService {

  constructor(private http: HttpClient) {}
  
  getItems(): Observable<Item[]> {
    return this.http.get<Item[]>('http://localhost:3000/posts/');
  }
}
