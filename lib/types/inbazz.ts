// Tipos para a integração com a API da INBAZZ

export interface InbazzRegistrationData {
  email: string;
  token: string; // 4 dígitos
  name: string;
  last_name: string;
  doc: string; // CPF válido
  birthday: string; // Formato YYYY-MM-DD
  ddd: string; // 2 dígitos
  phone_number: string; // 8 ou 9 dígitos
  gender: 'masculino' | 'feminino' | 'outro' | 'nao_informar';
  username: string; // Instagram sem @, apenas letras minúsculas
  cep: string; // 8 dígitos
  country: string;
  address_state: string; // UF com 2 letras maiúsculas
  address_city: string;
  address_neighborhood: string;
  address_street: string;
  address_number: string;
  tiktok?: string; // Opcional
  terms_file_url: string; // URL do aceite de termos (obrigatório)
  tag: string; // Tags separadas por vírgula
  description_json: string; // JSON string com perguntas customizadas
}

export interface InbazzVerifyEmailRequest {
  email: string;
}

export interface InbazzValidateEmailRequest {
  email: string;
  token: string; // 4 dígitos
}

export interface InbazzApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface ViaCepResponse {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  ibge: string;
  gia: string;
  ddd: string;
  siafi: string;
  erro?: boolean;
}

export type FormStep = 'email' | 'token' | 'form';

export interface CustomFieldsData {
  [key: string]: string;
}
