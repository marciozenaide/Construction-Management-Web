import { HttpClient, httpResource } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { TarefaRequest, TarefaResponse } from "../models/tarefa.model";
import { Observable, tap } from "rxjs";
import { MessageResponse } from "../../obras/models/obra.model";

@Injectable({
  providedIn: 'root'
})
export class TarefaService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/tarefas';

  // Listagem reativa gerenciada por Signal
  readonly tarefasResource = httpResource<TarefaResponse[]>(() => this.apiUrl, {
    defaultValue: []
  });

  criar(tarefa: TarefaRequest):Observable<TarefaResponse> {
    return this.http.post<TarefaResponse>(this.apiUrl, tarefa).pipe(
      // Atualiza a lista automaticamente após salvar no banco
      tap(() => this.tarefasResource.reload())
    )
  };

  excluir(id:number):Observable<MessageResponse> {
      return this.http.delete<MessageResponse>(`${this.apiUrl}/${id}`).pipe(
        // Atualiza a lista automaticamente após excluir
        tap(()=> this.tarefasResource.reload())
      )
  };

}
