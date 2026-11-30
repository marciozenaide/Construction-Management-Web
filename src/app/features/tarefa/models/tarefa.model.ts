export type StatusTarefa = 'PENDENTE' | 'EM_ANDAMENTO' | 'CONCLUIDA' | 'CANCELADA';
export type Prioridade = 'BAIXA' | 'MEDIA' | 'ALTA' |  'URGENTE';

export interface TarefaResponse {
  id: number;
  obraId: number;
  obraNome:string;
  trabalhadorId: number;
  trabalhadorNome: string;
  titulo: string;
  descricao?: string;
  statusTarefa: StatusTarefa;
  prioridade: Prioridade;
  dataInicio: string;           // Formato ISO: YYYY-MM-DD
  dataPrevisaoTermino: string;  // Formato ISO: YYYY-MM-DD
  dataConclusao: string;
  dataCriacao: string;
  dataAtualizacao: string;
}

export interface TarefaRequest {
  obraId: number;
  trabalhadorId: number;
  titulo: string;
  descricao?: string;
  statusTarefa: StatusTarefa;
  prioridade: Prioridade;
  dataInicio?: string;           // Formato ISO: YYYY-MM-DD
  dataPrevisaoTermino?: string;  // Formato ISO: YYYY-MM-DD
  dataConclusao?: string;
}
