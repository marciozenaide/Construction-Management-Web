export interface trabalhadorResponse {
  id:number;
  nome:string;
  cpf:string;
  funcao:string;
  email?:string;
  telefone?:string;
  dataCriacao:string
}

export interface trabalhadorRequest {
  nome:string;
  cpf:string;
  funcao:string;
  email?:string;
  telefone?:string;
}
