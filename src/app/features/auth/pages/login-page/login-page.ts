import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';


@Component({
  imports: [ ReactiveFormsModule ],
  selector: 'app-login-page',
  styleUrl: './login-page.scss',
  templateUrl: './login-page.html',
})
export class LoginPage {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly modoCadastro = signal(false);
  protected readonly carregando = signal(false);
  protected readonly mensagemErro = signal<string | null>(null);
  protected readonly mensagemSucesso = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    nome: [''],
    email: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required, Validators.minLength(6)]]
  });

  alternarModo() {
    this.modoCadastro.update(v => !v);
    this.mensagemErro.set(null);
    this.mensagemSucesso.set(null);
  }

  enviar() {
    if (this.form.invalid) {
        this.form.markAllAsTouched();
        return;
      }

      this.carregando.set(true);
      this.mensagemErro.set(null);
      const { nome, email, senha } = this.form.getRawValue();

      if (this.modoCadastro()) {
        this.authService.register({ nome, email, senha }).subscribe({
          next: (res) => {
              const msg = res?.message || 'Usuário cadastrado com sucesso!';
              this.mensagemSucesso.set(`${msg} Faça login para continuar.`);
              this.modoCadastro.set(false);
              this.carregando.set(false);
          },
          error: (err) => {
              this.mensagemErro.set(err.error?.message || 'Erro ao cadastrar usuário.');
              this.carregando.set(false);
          }
        });
      } else {
         this.authService.login({ email, senha }).subscribe({
            next: () => {
              this.carregando.set(false);
              this.router.navigate(['/obras']);
            },
            error: () => {
              this.mensagemErro.set('E-mail ou senha inválidos.');
              this.carregando.set(false);
            }
        });
      }
    }
}
