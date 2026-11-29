import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ObraService } from '../../services/obra.service';
import { ObraRequest, StatusObra } from '../../models/obra.model';

@Component({
  imports: [ ReactiveFormsModule, DatePipe  ],
  selector: 'app-obras-page',
  styleUrl: './obras-page.scss',
  templateUrl: './obras-page.html',
})
export class ObrasPage {
  private readonly fb = inject(FormBuilder);
  private readonly obraService = inject(ObraService);

  protected readonly statusOpcoes: StatusObra[] = [
    'PLANEJADA',
    'EM_ANDAMENTO',
    'CONCLUIDA',
    'CANCELADA'
  ];

  protected readonly salvando = signal(false);
  protected readonly mensagemFeedback = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    nome:['',[Validators.required,Validators.maxLength(150)]],
    descricao:['',[Validators.maxLength(500)]],
    endereco:['',[Validators.maxLength(200)]],
    statusObra:['PLANEJADA' as StatusObra,[Validators.required]],
    dataInicio:[''],
    dataPrevisaoTermino:['']
  });

  salvar(){
    if (this.form.invalid){
      this.form.markAllAsTouched();
      return;
    }

    this.salvando.set(true);
    const valores = this.form.getRawValue();

    // Converte strings vazias de datas opcionais para undefined (evita erro de parse no LocalDate do Java)
    const payload: ObraRequest = {
      nome: valores.nome,
      descricao: valores.descricao || undefined,
      endereco: valores.endereco || undefined,
      statusObra: valores.statusObra,
      dataInicio: valores.dataInicio || undefined,
      dataPrevisaoTermino: valores.dataPrevisaoTermino || undefined
    };

    this.obraService.criar(payload).subscribe({
      next:()=>{
          this.form.reset({statusObra:'PLANEJADA'});
          this.mensagemFeedback.set('Obra cadastrada com sucesso');
          this.salvando.set(false);
      },
      error:(err) => {
        console.error('Erro ao salvar obra:', err);
        this.mensagemFeedback.set('Erro ao salvar obra. Verifique os dados.'),
        this.salvando.set(false);
      }
    });
  }

  excluir(id:number, nome: string){
    if (!confirm(`Deseja realmente excluir a obra "${nome}"?`)){ return;}

    this.obraService.excluir(id).subscribe({
      next: (res) => this.mensagemFeedback.set(res.message),
      error: (err) => console.error('Erro ao excluir:', err)
    });

  }


}
