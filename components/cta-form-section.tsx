"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import {
  isValidCPF,
  isValidCEP,
  isValidPhone,
  isValidDDD,
  isValidInstagramUsername,
  formatDateToAPI,
  cleanCPF,
  cleanCEP,
  cleanPhone,
  formatCPF,
  formatCEP,
  formatPhone,
} from "@/lib/validators"

type FormStep = 'email' | 'token' | 'form';

interface FormData {
  email: string;
  token: string;
  name: string;
  last_name: string;
  doc: string;
  birthday: string;
  ddd: string;
  phone_number: string;
  gender: string;
  username: string;
  cep: string;
  country: string;
  address_state: string;
  address_city: string;
  address_neighborhood: string;
  address_street: string;
  address_number: string;
  tiktok?: string;
  coupon_suggestion?: string;
  favorite_color?: string;
  terms_accepted: boolean;
}

export function CTAFormSection() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [currentStep, setCurrentStep] = useState<FormStep>('email')
  const [formData, setFormData] = useState<FormData>({
    email: '',
    token: '',
    name: '',
    last_name: '',
    doc: '',
    birthday: '',
    ddd: '',
    phone_number: '',
    gender: '',
    username: '',
    cep: '',
    country: 'Brasil',
    address_state: '',
    address_city: '',
    address_neighborhood: '',
    address_street: '',
    address_number: '',
    tiktok: '',
    coupon_suggestion: '',
    favorite_color: '',
    terms_accepted: false,
  })


  // Buscar endereço pelo CEP
  const handleCEPChange = async (cep: string) => {
    const cleanedCEP = cleanCEP(cep);
    setFormData({ ...formData, cep: cleanedCEP });

    if (cleanedCEP.length === 8) {
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cleanedCEP}/json/`);
        const data = await response.json();

        if (!data.erro) {
          setFormData(prev => ({
            ...prev,
            address_street: data.logradouro || '',
            address_neighborhood: data.bairro || '',
            address_city: data.localidade || '',
            address_state: data.uf || '',
          }));
        }
      } catch (error) {
        console.error('Erro ao buscar CEP:', error);
      }
    }
  };

  // Etapa 1: Verificar email
  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/inbazz/verify-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao verificar email');
      }

      toast({
        title: "Email enviado!",
        description: "Verifique sua caixa de entrada e insira o código de 4 dígitos.",
      });

      setCurrentStep('token');
    } catch (error) {
      toast({
        title: "Erro",
        description: error instanceof Error ? error.message : "Erro ao verificar email",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Etapa 2: Validar token
  const handleTokenSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.token.length !== 4) {
      toast({
        title: "Token inválido",
        description: "O token deve ter 4 dígitos",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/inbazz/validate-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email: formData.email,
          token: formData.token 
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Token inválido');
      }

      toast({
        title: "Email confirmado!",
        description: "Agora complete seu cadastro.",
      });

      setCurrentStep('form');
    } catch (error) {
      toast({
        title: "Erro",
        description: error instanceof Error ? error.message : "Token inválido",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Etapa 3: Enviar formulário completo
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validações
    if (!isValidCPF(formData.doc)) {
      toast({
        title: "CPF inválido",
        description: "Por favor, insira um CPF válido",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    if (!formData.gender) {
      toast({
        title: "Gênero não selecionado",
        description: "Por favor, selecione seu gênero",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    if (!isValidCEP(formData.cep)) {
      toast({
        title: "CEP inválido",
        description: "Por favor, insira um CEP válido com 8 dígitos",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    if (!isValidDDD(formData.ddd)) {
      toast({
        title: "DDD inválido",
        description: "Por favor, insira um DDD válido com 2 dígitos",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    if (!isValidPhone(formData.phone_number)) {
      toast({
        title: "Telefone inválido",
        description: "Por favor, insira um telefone válido com 8 ou 9 dígitos",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    if (!isValidInstagramUsername(formData.username)) {
      toast({
        title: "Instagram inválido",
        description: "Use apenas letras minúsculas, números, pontos e underscores (sem @)",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    if (!formData.terms_accepted) {
      toast({
        title: "Termos não aceitos",
        description: "Você precisa aceitar os termos para continuar",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    try {
      // Montar description_json com campos customizados
      const descriptionJson = JSON.stringify({
        "Sugestão de Cupom": formData.coupon_suggestion || "",
        "Cor Favorita": formData.favorite_color || "",
      });

      // Preparar payload
      const payload = {
        email: formData.email,
        token: formData.token,
        name: formData.name,
        last_name: formData.last_name,
        doc: cleanCPF(formData.doc),
        birthday: formatDateToAPI(formData.birthday),
        ddd: cleanPhone(formData.ddd),
        phone_number: cleanPhone(formData.phone_number),
        gender: formData.gender,
        username: formData.username.replace('@', ''),
        cep: cleanCEP(formData.cep),
        country: formData.country,
        address_state: formData.address_state,
        address_city: formData.address_city,
        address_neighborhood: formData.address_neighborhood,
        address_street: formData.address_street,
        address_number: formData.address_number,
        tag: "creator,embaixador",
        description_json: descriptionJson,
        terms_file_url: process.env.NEXT_PUBLIC_TERMS_URL || "https://cdn.seusite.com/termos/aceite.pdf",
        ...(formData.tiktok && { tiktok: formData.tiktok.replace('@', '') }),
      };

      console.log('📤 Payload sendo enviado:', payload);
      console.log('🎭 Gênero selecionado:', formData.gender);

      const response = await fetch('/api/inbazz/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao registrar');
      }

      toast({
        title: "Cadastro realizado com sucesso!",
        description: "Bem-vindo à Comunidade B-SOIN!",
      });

      // Resetar formulário
      setFormData({
        email: '',
        token: '',
        name: '',
        last_name: '',
        doc: '',
        birthday: '',
        ddd: '',
        phone_number: '',
        gender: '',
        username: '',
        cep: '',
        country: 'Brasil',
        address_state: '',
        address_city: '',
        address_neighborhood: '',
        address_street: '',
        address_number: '',
        tiktok: '',
        coupon_suggestion: '',
        favorite_color: '',
        terms_accepted: false,
      });
      setCurrentStep('email');
    } catch (error) {
      toast({
        title: "Erro ao registrar",
        description: error instanceof Error ? error.message : "Erro ao processar cadastro",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="form" className="relative py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8 text-center">
            <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">Inscreva-se agora</h3>
            <p className="text-lg text-muted-foreground">Bora criar juntos?</p>
          </div>

          <div className="p-6 md:p-8 rounded-2xl border border-border bg-background shadow-lg">
            {/* Etapa 1: Verificar Email */}
            {currentStep === 'email' && (
              <form onSubmit={handleEmailSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail *</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    required 
                    placeholder="seu@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-muted/20"
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full text-base font-semibold bg-accent hover:bg-accent/90 text-accent-foreground"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Enviando..." : "Enviar código de verificação"}
                </Button>
              </form>
            )}

            {/* Etapa 2: Validar Token */}
            {currentStep === 'token' && (
              <form onSubmit={handleTokenSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="token">Código de verificação *</Label>
                  <Input 
                    id="token" 
                    type="text" 
                    required 
                    placeholder="1234"
                    maxLength={4}
                    value={formData.token}
                    onChange={(e) => setFormData({ ...formData, token: e.target.value.replace(/\D/g, '') })}
                    className="bg-muted/20 text-center text-2xl tracking-widest"
                  />
                  <p className="text-sm text-muted-foreground">Enviamos um código para {formData.email}</p>
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full text-base font-semibold bg-accent hover:bg-accent/90 text-accent-foreground"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Validando..." : "Verificar código"}
                </Button>
              </form>
            )}

            {/* Etapa 3: Formulário Completo */}
            {currentStep === 'form' && (
              <form onSubmit={handleFormSubmit} className="space-y-5">
                {/* Dados Pessoais */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome *</Label>
                    <Input 
                      id="name" 
                      type="text"
                      required 
                      placeholder="Seu nome"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-muted/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last_name">Sobrenome *</Label>
                    <Input 
                      id="last_name" 
                      type="text"
                      required 
                      placeholder="Seu sobrenome"
                      value={formData.last_name}
                      onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                      className="bg-muted/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="doc">CPF *</Label>
                  <Input 
                    id="doc" 
                    type="text"
                    required 
                    placeholder="000.000.000-00"
                    value={formData.doc}
                    onChange={(e) => {
                      const cleaned = cleanCPF(e.target.value);
                      setFormData({ ...formData, doc: formatCPF(cleaned) });
                    }}
                    maxLength={14}
                    className="bg-muted/20"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="birthday">Data de nascimento *</Label>
                  <Input 
                    id="birthday" 
                    type="text"
                    required 
                    placeholder="DD/MM/AAAA"
                    value={formData.birthday}
                    onChange={(e) => {
                      let value = e.target.value.replace(/\D/g, '');
                      if (value.length >= 2) {
                        value = value.slice(0, 2) + '/' + value.slice(2);
                      }
                      if (value.length >= 5) {
                        value = value.slice(0, 5) + '/' + value.slice(5);
                      }
                      setFormData({ ...formData, birthday: value.slice(0, 10) });
                    }}
                    maxLength={10}
                    className="bg-muted/20"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="ddd">DDD *</Label>
                    <Input 
                      id="ddd" 
                      type="text"
                      required 
                      placeholder="27"
                      value={formData.ddd}
                      onChange={(e) => setFormData({ ...formData, ddd: e.target.value.replace(/\D/g, '').slice(0, 2) })}
                      maxLength={2}
                      className="bg-muted/20"
                    />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="phone_number">Telefone *</Label>
                    <Input 
                      id="phone_number" 
                      type="text"
                      required 
                      placeholder="99999-9999"
                      value={formData.phone_number}
                      onChange={(e) => {
                        const cleaned = cleanPhone(e.target.value);
                        setFormData({ ...formData, phone_number: formatPhone(cleaned) });
                      }}
                      maxLength={10}
                      className="bg-muted/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gender">Gênero *</Label>
                  <Select 
                    value={formData.gender} 
                    onValueChange={(value) => setFormData({ ...formData, gender: value })}
                    required
                  >
                    <SelectTrigger id="gender" className="bg-muted/20">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Masculino">Masculino</SelectItem>
                      <SelectItem value="Feminino">Feminino</SelectItem>
                      <SelectItem value="Outros">Não-binário</SelectItem>
                      <SelectItem value="nao_informar">Prefiro não dizer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Redes Sociais */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="username">Instagram *</Label>
                    <Input 
                      id="username" 
                      type="text"
                      required 
                      placeholder="@seuperfil"
                      value={formData.username}
                      onChange={(e) => setFormData({ ...formData, username: e.target.value.toLowerCase().replace('@', '') })}
                      className="bg-muted/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tiktok">TikTok</Label>
                    <Input 
                      id="tiktok" 
                      type="text"
                      placeholder="@seuperfil"
                      value={formData.tiktok}
                      onChange={(e) => setFormData({ ...formData, tiktok: e.target.value.toLowerCase().replace('@', '') })}
                      className="bg-muted/20"
                    />
                  </div>
                </div>

                {/* Endereço */}
                <div className="space-y-2">
                  <Label htmlFor="cep">CEP *</Label>
                  <Input 
                    id="cep" 
                    type="text"
                    required 
                    placeholder="00000-000"
                    value={formData.cep}
                    onChange={(e) => {
                      const cleaned = cleanCEP(e.target.value);
                      handleCEPChange(formatCEP(cleaned));
                    }}
                    maxLength={9}
                    className="bg-muted/20"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address_state">Estado *</Label>
                  <Input 
                    id="address_state" 
                    type="text"
                    required
                    value={formData.address_state}
                    onChange={(e) => setFormData({ ...formData, address_state: e.target.value })}
                    className="bg-muted/20"
                    disabled={formData.address_state !== ''}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="address_city">Cidade *</Label>
                    <Input 
                      id="address_city" 
                      type="text"
                      required
                      value={formData.address_city}
                      onChange={(e) => setFormData({ ...formData, address_city: e.target.value })}
                      className="bg-muted/20"
                      disabled={formData.address_city !== ''}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address_neighborhood">Bairro *</Label>
                    <Input 
                      id="address_neighborhood" 
                      type="text"
                      required
                      value={formData.address_neighborhood}
                      onChange={(e) => setFormData({ ...formData, address_neighborhood: e.target.value })}
                      className="bg-muted/20"
                      disabled={formData.address_neighborhood !== ''}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address_street">Logradouro *</Label>
                  <Input 
                    id="address_street" 
                    type="text"
                    required
                    value={formData.address_street}
                    onChange={(e) => setFormData({ ...formData, address_street: e.target.value })}
                    className="bg-muted/20"
                    disabled={formData.address_street !== ''}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="address_number">Número *</Label>
                    <Input 
                      id="address_number" 
                      type="text"
                      required 
                      placeholder="123"
                      value={formData.address_number}
                      onChange={(e) => setFormData({ ...formData, address_number: e.target.value })}
                      className="bg-muted/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="coupon_suggestion">Sugestão de cupom *</Label>
                    <Input 
                      id="coupon_suggestion" 
                      type="text"
                      required
                      placeholder="Ex: PIBE10, SEUNOME15..."
                      value={formData.coupon_suggestion}
                      onChange={(e) => setFormData({ ...formData, coupon_suggestion: e.target.value.toUpperCase() })}
                      className="bg-muted/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="favorite_color">Cor Favorita</Label>
                  <Input 
                    id="favorite_color" 
                    type="text"
                    placeholder="Azul"
                    value={formData.favorite_color}
                    onChange={(e) => setFormData({ ...formData, favorite_color: e.target.value })}
                    className="bg-muted/20"
                  />
                </div>

                {/* Termos */}
                <div className="flex items-start space-x-2 pt-2">
                  <Checkbox 
                    id="terms" 
                    required 
                    checked={formData.terms_accepted}
                    onCheckedChange={(checked) => setFormData({ ...formData, terms_accepted: checked as boolean })}
                  />
                  <label
                    htmlFor="terms"
                    className="text-sm text-muted-foreground leading-relaxed cursor-pointer"
                  >
                    Autorizo o uso da imagem em fotos, vídeos e outros materiais relacionados. Declaro que li e aceito os{" "}
                    <a href={process.env.NEXT_PUBLIC_TERMS_URL || "https://cdn.seusite.com/termos/aceite.pdf"} target="_blank" rel="noopener noreferrer" className="underline">
                      termos de uso
                    </a>. *
                  </label>
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full text-base font-semibold bg-accent hover:bg-accent/90 text-accent-foreground"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Enviando..." : "Finalizar inscrição"}
                </Button>
              </form>
            )}
          </div>

          {/* Progress indicator */}
          <div className="mt-6 flex justify-center gap-2">
            {['email', 'token', 'form'].map((s, index) => (
              <div
                key={s}
                className={`h-2 rounded-full transition-all duration-300 ${
                  s === currentStep
                    ? "w-8 bg-accent"
                    : index < ['email', 'token', 'form'].indexOf(currentStep)
                      ? "w-2 bg-accent/50"
                      : "w-2 bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
