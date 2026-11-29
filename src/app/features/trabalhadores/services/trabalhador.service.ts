import { HttpClient, httpResource } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { trabalhadorRequest, trabalhadorResponse } from "../models/trabalhador.model";
import { Observable, tap } from "rxjs";
import { MessageResponse } from '../../obras/models/obra.model';

@Injectable({
  providedIn: 'root'
})
export class trabalhadorService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/trabalhadores';

  readonly trabalhadoresResource = httpResource<trabalhadorResponse[]>(() => this.apiUrl,{
      defaultValue: []
  });

  criar(trabalhador: trabalhadorRequest):Observable<trabalhadorResponse>{
    return this.http.post<trabalhadorResponse>(this.apiUrl,trabalhador).pipe(
      tap(() => this.trabalhadoresResource.reload())
    );
  }

  excluir(id:number):Observable<MessageResponse>{
    return this.http.delete<MessageResponse>(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.trabalhadoresResource.reload())
    );
  }
}
