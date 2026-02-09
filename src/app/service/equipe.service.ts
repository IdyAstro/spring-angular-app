import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { ResponseWrapper } from '../models/response-wrapper';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EquipeService {
  
  constructor(private http:HttpClient) { }
  
  BaseUrl = "https://backend.pic-technology.net/api/v1/equipe";

   // Equipe requests
  
  public getAllMember(): Observable<ResponseWrapper> {
    return this.http.get<ResponseWrapper>(`${this.BaseUrl}/public`);
  }
}
