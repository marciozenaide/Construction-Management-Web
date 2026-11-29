export type StatusObra = 'PLANEJADA' | 'EM_ANDAMENTO' | 'CONCLUIDA' | 'CANCELADA';

export interface ObraResponse {
  id: number;
  nome: string;
  descricao?: string;
  endereco?: string;
  statusObra: StatusObra;
  dataInicio: string;           // Formato ISO: YYYY-MM-DD
  dataPrevisaoTermino: string;  // Formato ISO: YYYY-MM-DD
  dataCriacao: string;
  dataAtualizacao: string;
}

export interface ObraRequest {
  nome: string;
  descricao?: string;
  endereco?: string;
  statusObra: StatusObra;
  dataInicio?: string;           // Formato ISO: YYYY-MM-DD
  dataPrevisaoTermino?: string;  // Formato ISO: YYYY-MM-DD
}

export interface MessageResponse {
  message: string;
}
