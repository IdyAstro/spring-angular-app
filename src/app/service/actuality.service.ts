// actuality.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Actuality } from '../models/actuality.model';
import { ResponseWrapper } from '../models/response-wrapper';



@Injectable({
  providedIn: 'root'
})
export class ActualityService {

  private baseUrl: string = "https://backend.pic-technology.net/api/v1/actuality";

  constructor(private http: HttpClient) { }

 public getAllActualities(page: number = 0, size: number = 6): Observable<ResponseWrapper> {
  return this.http.get<ResponseWrapper>(
    `${this.baseUrl}/public`,
    {
      params: {
        page: page.toString(),
        size: size.toString()
      }
    }
  );
}

public searchActualities(keyword: string, page: number = 0, size: number = 6): Observable<ResponseWrapper> {
  return this.http.get<ResponseWrapper>(`${this.baseUrl}/search`, {
    params: {
      keyword,
      page: page.toString(),
      size: size.toString()
    }
  });
}

  public getActualityById(id: number): Observable<ResponseWrapper> {
    return this.http.get<ResponseWrapper>(`${this.baseUrl}/${id}`);
  }

  public getRecentActuality(): Observable<ResponseWrapper> {
    return this.http.get<ResponseWrapper>(`${this.baseUrl}/dashboard`);
  }
}
 