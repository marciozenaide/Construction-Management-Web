import { HttpClient } from "@angular/common/http";
import { computed, inject, Injectable, signal } from "@angular/core";
import { Router } from "@angular/router";
import { Observable, tap } from "rxjs";
import { MessageResponse } from "../../features/obras/models/obra.model";

export interface LoginRequest {
  email: string;
  senha: string;
}

export interface RegisterRequest {
  nome: string;
  email: string;
  senha: string;
}

export interface AuthResponse {
  token: string;
  nome: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly apiUrl = '/api/auth';
  private readonly TOKEN_KEY = 'cm_auth_token';
  private readonly USER_KEY = 'cm_auth_user';

  private readonly _token = signal<string | null>(localStorage.getItem(this.TOKEN_KEY));
  private readonly _usuarioNome = signal<string | null>(localStorage.getItem(this.USER_KEY));

  readonly token = this._token.asReadonly();
  readonly usuarioNome = this._usuarioNome.asReadonly();
  readonly estaAutenticado = computed(() => !!this._token());

  login(credenciais: LoginRequest): Observable<AuthResponse> {
      return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credenciais).pipe(
          tap((res) => {
            localStorage.setItem(this.TOKEN_KEY, res.token);
            localStorage.setItem(this.USER_KEY, res.nome);
            this._token.set(res.token);
            this._usuarioNome.set(res.nome);
          }
      ));
  }

  register(dados: RegisterRequest): Observable<MessageResponse> {
     return this.http.post<MessageResponse>(`${this.apiUrl}/register`, dados);
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this._token.set(null);
    this._usuarioNome.set(null);
    this.router.navigate(['/login']);
  }
}
