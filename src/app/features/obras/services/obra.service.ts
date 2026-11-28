import { MessageResponse, ObraRequest } from './../models/obra.model';
import { HttpClient, httpResource } from "@angular/common/http"
import { inject, Injectable } from "@angular/core"
import { readonly } from "@angular/forms/signals"
import { ObraResponse } from "../models/obra.model"
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ObraService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/obras';

  // Listagem reativa gerenciada por Signal
  readonly obrasResource = httpResource<ObraResponse[]>(() => this.apiUrl, {
    defaultValue: []
  });

  criar(obra: ObraRequest):Observable<ObraResponse> {
      return this.http.post<ObraResponse>(this.apiUrl, obra).pipe(
        // Atualiza a lista automaticamente após salvar no banco
        tap(() => this.obrasResource.reload())
      )
  };

  excluir(id:number):Observable<MessageResponse> {
      return this.http.delete<MessageResponse>(`${this.apiUrl}/${id}`).pipe(
        // Atualiza a lista automaticamente após excluir
        tap(()=> this.obrasResource.reload())
      )
  };

}
