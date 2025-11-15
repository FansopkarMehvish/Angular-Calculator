import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CalculatorService {

  private apiUrl = 'http://localhost:8080/api/add';

  constructor(private http: HttpClient) {}

  addNumbers(num1: number, num2: number): Observable<number> {

    const params = new HttpParams()
      .set('num1', num1)
      .set('num2', num2);

    return this.http.post<number>(this.apiUrl, {}, { params });
  }
}
