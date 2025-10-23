// Validação de CPF
export function isValidCPF(cpf: string): boolean {
  cpf = cpf.replace(/\D/g, '');
  
  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) {
    return false;
  }

  let sum = 0;
  let remainder;

  for (let i = 1; i <= 9; i++) {
    sum += parseInt(cpf.substring(i - 1, i)) * (11 - i);
  }

  remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cpf.substring(9, 10))) return false;

  sum = 0;
  for (let i = 1; i <= 10; i++) {
    sum += parseInt(cpf.substring(i - 1, i)) * (12 - i);
  }

  remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cpf.substring(10, 11))) return false;

  return true;
}

// Validação de CEP
export function isValidCEP(cep: string): boolean {
  cep = cep.replace(/\D/g, '');
  return cep.length === 8;
}

// Validação de telefone
export function isValidPhone(phone: string): boolean {
  phone = phone.replace(/\D/g, '');
  return phone.length === 8 || phone.length === 9;
}

// Validação de DDD
export function isValidDDD(ddd: string): boolean {
  ddd = ddd.replace(/\D/g, '');
  return ddd.length === 2;
}

// Validação de username do Instagram
export function isValidInstagramUsername(username: string): boolean {
  // Remove @ se existir
  username = username.replace('@', '');
  // Apenas letras minúsculas, números, pontos e underscores
  return /^[a-z0-9._]+$/.test(username);
}

// Formatar data de dd/mm/aaaa para aaaa-mm-dd
export function formatDateToAPI(date: string): string {
  const [day, month, year] = date.split('/');
  return `${year}-${month}-${day}`;
}

// Formatar data de aaaa-mm-dd para dd/mm/aaaa
export function formatDateFromAPI(date: string): string {
  const [year, month, day] = date.split('-');
  return `${day}/${month}/${year}`;
}

// Limpar CPF (remover pontos e traços)
export function cleanCPF(cpf: string): string {
  return cpf.replace(/\D/g, '');
}

// Limpar CEP (remover traço)
export function cleanCEP(cep: string): string {
  return cep.replace(/\D/g, '');
}

// Limpar telefone (remover parênteses, espaços e traços)
export function cleanPhone(phone: string): string {
  return phone.replace(/\D/g, '');
}

// Formatar CPF para exibição
export function formatCPF(cpf: string): string {
  cpf = cleanCPF(cpf);
  return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

// Formatar CEP para exibição
export function formatCEP(cep: string): string {
  cep = cleanCEP(cep);
  return cep.replace(/(\d{5})(\d{3})/, '$1-$2');
}

// Formatar telefone para exibição
export function formatPhone(phone: string): string {
  phone = cleanPhone(phone);
  if (phone.length === 8) {
    return phone.replace(/(\d{4})(\d{4})/, '$1-$2');
  } else if (phone.length === 9) {
    return phone.replace(/(\d{5})(\d{4})/, '$1-$2');
  }
  return phone;
}
