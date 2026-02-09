import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ResponseWrapper } from '../models/response-wrapper';
import { API_URL } from '../shared/global-variable';
import { Contact } from '../models/contact';

@Injectable({
  providedIn: 'root'
})
export class GlobalService {


  private _http: HttpClient = inject(HttpClient);

  constructor() { }

  // Services requests
  public getServiceAccueilPage(): Observable<ResponseWrapper> {
    return this._http.get<ResponseWrapper>(`${API_URL}/service/accueil`);
  }

  public getServiceByCategorie() :Observable<ResponseWrapper> {
    return this._http.get<ResponseWrapper>(`${API_URL}/service/volet/{idVolet}`)
  }

  public getAllServices(): Observable<ResponseWrapper> {
    return this._http.get<ResponseWrapper>(`${API_URL}/service/list`);
  }


   // 🔹 Obtenir tous les services d'un volet (ici volet_id = 1)
getServicesVolet1() {
  return this._http.get('/api/v1/public/service/filter?v=1&c=0');
}

public getServiceMenu(): Observable<ResponseWrapper> {
  return this._http.get<ResponseWrapper>(`${API_URL}/service/menu`);
}

public getVoletMenu(): Observable<ResponseWrapper> {
  return this._http.get<ResponseWrapper>(`${API_URL}/service/menu`);
}


  public getAllFilterServices(idVolet: number, idCategorie: number): Observable<ResponseWrapper> {
    return this._http.get<ResponseWrapper>(`${API_URL}/service/filter?v=${idVolet}&c=${idCategorie}`);
  }

  // Produits requests
  public getProduitsAccueilPage(): Observable<ResponseWrapper> {
    return this._http.get<ResponseWrapper>(`${API_URL}/produits/accueil`);
  }

  public getAllProduits(): Observable<ResponseWrapper> {
    return this._http.get<ResponseWrapper>(`${API_URL}/produits/list`);
  }

  //Experience requests
  public getExperienceAccueilPage(): Observable<ResponseWrapper> {
    return this._http.get<ResponseWrapper>(`${API_URL}/experience/accueil`);
  }

  public getAllExperience(): Observable<ResponseWrapper> {
    return this._http.get<ResponseWrapper>(`${API_URL}/experience/list`);
  }

  //Categorie requests
  public getAllCategorie(): Observable<ResponseWrapper> {
    return this._http.get<ResponseWrapper>(`${API_URL}/config/categorie/list`);
  }


  //Actuality requests 

 
  // ================== Contact ==================
  public getContact(): Observable<ResponseWrapper> {
    return this._http.get<ResponseWrapper>(`${API_URL}/config/contact/get`);
  }

  public getAllReseauSocial(): Observable<ResponseWrapper> {
    return this._http.get<ResponseWrapper>(`${API_URL}/config/rs/list`);
  }

  public sendContactMesg(contact: any): Observable<ResponseWrapper> {
    return this._http.post<ResponseWrapper>(`${API_URL}/contact/send`, contact);
  }
}
