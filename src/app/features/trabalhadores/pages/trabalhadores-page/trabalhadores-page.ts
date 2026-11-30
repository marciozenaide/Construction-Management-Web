import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators, ɵInternalFormsSharedModule } from '@angular/forms';
import { TrabalhadorService } from '../../services/trabalhador.service';
import { trabalhadorRequest } from '../../models/trabalhador.model';

@Component({
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  selector: 'app-trabalhadores-page',
  styleUrl: './trabalhadores-page.scss',
  templateUrl: './trabalhadores-page.html',
})
export class TrabalhadoresPage {
  private readonly fb = inject(FormBuilder);
  private readonly trabalhadorService = inject(TrabalhadorService);

  protected readonly salvando = signal(false);
  protected readonly mensagemFeedback = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    nome:['',[Validators.required,Validators.maxLength(150)]],
    cpf:['',[Validators.required,Validators.maxLength(14)]],
    funcao:['',[Validators.required,Validators.maxLength(100)]],
    email:['',[Validators.email,Validators.maxLength(150)]],
    telefone:['',[Validators.maxLength(20)]]
  });

salvar(){
  if (this.form.invalid){
      this.form.markAllAsTouched();
      return;
  }

  this.salvando.set(true);
  const valores = this.form.getRawValue();

  const payload: trabalhadorRequest={
    nome:valores.nome,
    cpf:valores.cpf,
    funcao: valores.funcao,
    email: valores.email || undefined,
    telefone: valores.telefone || undefined
  };

  this.trabalhadorService.criar(payload).subscribe({
    next:() => {
        this.form.reset();
        this.mensagemFeedback.set('Trabalhador cadastrado com sucesso!');
        this.salvando.set(false);
      },
    error:(err) => {
      console.log('Erro ao salvar trabalhador.',err);
      // Captura mensagem de erro do back-end (ex: CPF duplicado) se houver
      const msgBackend = err.error?.message || 'Erro ao salvar trabalhador. Verifique os dados.';
      this.mensagemFeedback.set(msgBackend);
      this.salvando.set(false);
    }
  });
}

excluir(id:number,nome:string){
  if (!confirm(`Deseja realmente excluir o trabalhador "${nome}"?`)) return;

  this.trabalhadorService.excluir(id).subscribe({
    next: (res) => this.mensagemFeedback.set(res.message),
    error: (err) => console.error('Erro ao excluir:', err)
  });
}

}
