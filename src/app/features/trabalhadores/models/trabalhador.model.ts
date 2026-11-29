export interface trabalhadorResponse {
  id:number;
  nome:string;
  cpf:string;
  funcao:string;
  emial?:string;
  telefone?:string;
  dataCriacao:string
}

export interface trabalhadorRequest {
  nome:string;
  cpf:string;
  funcao:string;
  emial?:string;
  telefone?:string;
}
