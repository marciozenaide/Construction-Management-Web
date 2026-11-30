import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TarefaService } from '../../services/tarefa.service';
import { Prioridade, StatusTarefa, TarefaRequest } from '../../models/tarefa.model';
import { ObraService } from '../../../obras/services/obra.service';
import { TrabalhadorService } from '../../../trabalhadores/services/trabalhador.service';

@Component({
  imports: [ ReactiveFormsModule, DatePipe ],
  selector: 'app-tarefas-page',
  styleUrl: './tarefas-page.scss',
  templateUrl: './tarefas-page.html',
})
export class TarefasPage {
  private readonly fb = inject(FormBuilder);
  private readonly tarefaService = inject(TarefaService);
  protected readonly obraService = inject(ObraService);
  protected readonly trabalhadorService = inject(TrabalhadorService);

  protected readonly statusOpcoesTarefa: StatusTarefa[] = [
    'PENDENTE',
    'EM_ANDAMENTO',
    'CONCLUIDA',
    'CANCELADA'
  ];

  protected readonly prioridadeOpcoes: Prioridade[] = [
    'BAIXA',
    'MEDIA',
    'ALTA',
    'URGENTE'
  ];

  protected readonly salvando = signal(false);
  protected readonly mensagemFeedback = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    obraId: [0, [Validators.required, Validators.min(1)]],
    trabalhadorId: [0, [Validators.required, Validators.min(1)]],
    titulo: ['', [Validators.required, Validators.maxLength(150)]],
    descricao: ['', [Validators.maxLength(500)]],
    statusTarefa: ['PENDENTE' as StatusTarefa, [Validators.required]],
    prioridade: ['MEDIA' as Prioridade],
    dataInicio: [''],
    dataPrevisaoTermino: [''],
    dataConclusao: ['']
  });

  salvar(){
    if (this.form.invalid){
      this.form.markAllAsTouched();
      return;
    }

    this.salvando.set(true);
    const valores = this.form.getRawValue();

    // Converte strings vazias de datas opcionais para undefined (evita erro de parse no LocalDate do Java)
    const payload: TarefaRequest = {
      obraId: Number(valores.obraId),
      trabalhadorId: Number(valores.trabalhadorId),
      titulo: valores.titulo,
      descricao: valores.descricao || undefined,
      statusTarefa: valores.statusTarefa,
      prioridade: valores.prioridade,
      dataInicio: valores.dataInicio || undefined,
      dataPrevisaoTermino: valores.dataPrevisaoTermino || undefined,
      dataConclusao: valores.dataConclusao || undefined
    };

    this.tarefaService.criar(payload).subscribe({
      next:()=>{
           this.form.reset({
            obraId: 0,
            trabalhadorId: 0,
            statusTarefa: 'PENDENTE',
            prioridade: 'MEDIA'
          });
          this.mensagemFeedback.set('Tarefa cadastrada com sucesso');
          this.salvando.set(false);
      },
      error:(err) => {
        console.error('Erro ao salvar tarefa:', err);
        this.mensagemFeedback.set('Erro ao salvar tarefa. Verifique os dados.'),
        this.salvando.set(false);
      }
    });
  }

  excluir(id:number, titulo: string){
    if (!confirm(`Deseja realmente excluir a tarefa "${titulo}"?`)){ return;}

    this.tarefaService.excluir(id).subscribe({
      next: (res) => this.mensagemFeedback.set(res.message),
      error: (err) => console.error('Erro ao excluir:', err)
    });
  }
}
