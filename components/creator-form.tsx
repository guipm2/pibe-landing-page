"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

type FormStep = "email" | "verification" | "personal" | "address"

export function CreatorForm() {
  const { toast } = useToast()
  const [step, setStep] = useState<FormStep>("email")
  const [verificationCode, setVerificationCode] = useState("")
  const [sentCode, setSentCode] = useState("")

  const [formData, setFormData] = useState({
    // Step 1: Email
    email: "",
    // Step 2: Personal Info
    name: "",
    surname: "",
    cpf: "",
    birthDate: "",
    ddd: "",
    phone: "",
    gender: "",
    instagram: "",
    tiktok: "",
    // Step 3: Address
    cep: "",
    country: "",
    state: "",
    city: "",
    neighborhood: "",
    street: "",
    number: "",
    complement: "",
    about: "",
    couponSuggestion: "",
    imageConsent: false,
  })

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.email) {
      toast({
        title: "E-mail obrigatório",
        description: "Por favor, insira seu e-mail.",
        variant: "destructive",
      })
      return
    }

    // Generate a mock 6-digit code
    const code = Math.floor(100000 + Math.random() * 900000).toString()
    setSentCode(code)

    toast({
      title: "Código enviado!",
      description: `Código de verificação: ${code} (mock)`,
    })

    setStep("verification")
  }

  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault()
    if (verificationCode !== sentCode) {
      toast({
        title: "Código inválido",
        description: "Por favor, verifique o código e tente novamente.",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "E-mail verificado!",
      description: "Agora vamos conhecer você melhor.",
    })

    setStep("personal")
  }

  const handlePersonalInfo = (e: React.FormEvent) => {
    e.preventDefault()

    if (
      !formData.name ||
      !formData.surname ||
      !formData.cpf ||
      !formData.birthDate ||
      !formData.ddd ||
      !formData.phone ||
      !formData.gender ||
      !formData.instagram
    ) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Informações salvas!",
      description: "Última etapa: endereço e preferências.",
    })

    setStep("address")
  }

  const handleCepBlur = async () => {
    if (formData.cep.length === 8) {
      try {
        const response = await fetch(`https://viacep.com.br/ws/${formData.cep}/json/`)
        const data = await response.json()

        if (!data.erro) {
          setFormData({
            ...formData,
            country: "Brasil",
            state: data.uf,
            city: data.localidade,
            neighborhood: data.bairro,
            street: data.logradouro,
          })
        }
      } catch (error) {
        console.log("[v0] CEP lookup error:", error)
      }
    }
  }

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.cep || !formData.number || !formData.about || !formData.couponSuggestion || !formData.imageConsent) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos obrigatórios e aceite os termos.",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Inscrição enviada! 🎉",
      description: "Voltamos em breve com novidades. Valeu por se inscrever!",
    })

    console.log("[v0] Form submitted:", formData)

    // Reset form
    setStep("email")
    setVerificationCode("")
    setSentCode("")
    setFormData({
      email: "",
      name: "",
      surname: "",
      cpf: "",
      birthDate: "",
      ddd: "",
      phone: "",
      gender: "",
      instagram: "",
      tiktok: "",
      cep: "",
      country: "",
      state: "",
      city: "",
      neighborhood: "",
      street: "",
      number: "",
      complement: "",
      about: "",
      couponSuggestion: "",
      imageConsent: false,
    })
  }

  return (
    <section className="relative py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8 text-center">
            <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">Inscreva-se agora</h3>
            <p className="text-lg text-muted-foreground">Bora criar juntos?</p>
          </div>

          <div className="p-6 md:p-8 rounded-2xl border border-border bg-background shadow-lg">
            {/* Step 1: Email */}
            {step === "email" && (
              <form onSubmit={handleSendCode} className="space-y-5">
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
                >
                  Enviar código de verificação
                </Button>
              </form>
            )}

            {/* Step 2: Verification Code */}
            {step === "verification" && (
              <form onSubmit={handleVerifyCode} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="code">Código de verificação *</Label>
                  <Input
                    id="code"
                    type="text"
                    required
                    placeholder="000000"
                    maxLength={6}
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    className="bg-muted/20 text-center text-2xl tracking-widest"
                  />
                  <p className="text-sm text-muted-foreground">Enviamos um código para {formData.email}</p>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full text-base font-semibold bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  Verificar código
                </Button>
              </form>
            )}

            {/* Step 3: Personal Info */}
            {step === "personal" && (
              <form onSubmit={handlePersonalInfo} className="space-y-5">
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
                    <Label htmlFor="surname">Sobrenome *</Label>
                    <Input
                      id="surname"
                      type="text"
                      required
                      placeholder="Seu sobrenome"
                      value={formData.surname}
                      onChange={(e) => setFormData({ ...formData, surname: e.target.value })}
                      className="bg-muted/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cpf">CPF *</Label>
                  <Input
                    id="cpf"
                    type="text"
                    required
                    placeholder="000.000.000-00"
                    maxLength={14}
                    value={formData.cpf}
                    onChange={(e) => {
                      let value = e.target.value.replace(/\D/g, "")
                      if (value.length <= 11) {
                        value = value.replace(/(\d{3})(\d)/, "$1.$2")
                        value = value.replace(/(\d{3})(\d)/, "$1.$2")
                        value = value.replace(/(\d{3})(\d{1,2})$/, "$1-$2")
                      }
                      setFormData({ ...formData, cpf: value })
                    }}
                    className="bg-muted/20"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="birthDate">Data de nascimento *</Label>
                  <Input
                    id="birthDate"
                    type="text"
                    required
                    placeholder="dd/mm/aaaa"
                    maxLength={10}
                    value={formData.birthDate}
                    onChange={(e) => {
                      let value = e.target.value.replace(/\D/g, "")
                      if (value.length <= 8) {
                        value = value.replace(/(\d{2})(\d)/, "$1/$2")
                        value = value.replace(/(\d{2})(\d)/, "$1/$2")
                      }
                      setFormData({ ...formData, birthDate: value })
                    }}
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
                      placeholder="11"
                      maxLength={2}
                      value={formData.ddd}
                      onChange={(e) => setFormData({ ...formData, ddd: e.target.value.replace(/\D/g, "") })}
                      className="bg-muted/20"
                    />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="phone">Telefone *</Label>
                    <Input
                      id="phone"
                      type="text"
                      required
                      placeholder="99999-9999"
                      maxLength={10}
                      value={formData.phone}
                      onChange={(e) => {
                        let value = e.target.value.replace(/\D/g, "")
                        if (value.length <= 9) {
                          value = value.replace(/(\d{5})(\d)/, "$1-$2")
                        }
                        setFormData({ ...formData, phone: value })
                      }}
                      className="bg-muted/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gender">Gênero *</Label>
                  <Select
                    value={formData.gender}
                    onValueChange={(value) => setFormData({ ...formData, gender: value })}
                  >
                    <SelectTrigger className="bg-muted/20">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="feminino">Feminino</SelectItem>
                      <SelectItem value="masculino">Masculino</SelectItem>
                      <SelectItem value="nao-binario">Não-binário</SelectItem>
                      <SelectItem value="prefiro-nao-dizer">Prefiro não dizer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="instagram">Instagram *</Label>
                    <Input
                      id="instagram"
                      type="text"
                      required
                      placeholder="@seuperfil"
                      value={formData.instagram}
                      onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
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
                      onChange={(e) => setFormData({ ...formData, tiktok: e.target.value })}
                      className="bg-muted/20"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full text-base font-semibold bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  Continuar
                </Button>
              </form>
            )}

            {/* Step 4: Address */}
            {step === "address" && (
              <form onSubmit={handleFinalSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="cep">CEP *</Label>
                  <Input
                    id="cep"
                    type="text"
                    required
                    placeholder="00000-000"
                    maxLength={9}
                    value={formData.cep}
                    onChange={(e) => {
                      let value = e.target.value.replace(/\D/g, "")
                      if (value.length <= 8) {
                        value = value.replace(/(\d{5})(\d)/, "$1-$2")
                      }
                      setFormData({ ...formData, cep: value })
                    }}
                    onBlur={handleCepBlur}
                    className="bg-muted/20"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="country">País</Label>
                  <Input
                    id="country"
                    type="text"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="bg-muted/20"
                    disabled
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="state">Estado</Label>
                    <Input
                      id="state"
                      type="text"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="bg-muted/20"
                      disabled
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">Cidade</Label>
                    <Input
                      id="city"
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="bg-muted/20"
                      disabled
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="neighborhood">Bairro</Label>
                  <Input
                    id="neighborhood"
                    type="text"
                    value={formData.neighborhood}
                    onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                    className="bg-muted/20"
                    disabled
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="street">Logradouro</Label>
                  <Input
                    id="street"
                    type="text"
                    value={formData.street}
                    onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                    className="bg-muted/20"
                    disabled
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="number">Número *</Label>
                    <Input
                      id="number"
                      type="text"
                      required
                      placeholder="123"
                      value={formData.number}
                      onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                      className="bg-muted/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="complement">Complemento</Label>
                    <Input
                      id="complement"
                      type="text"
                      placeholder="Apto 45"
                      value={formData.complement}
                      onChange={(e) => setFormData({ ...formData, complement: e.target.value })}
                      className="bg-muted/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="about">Sobre você *</Label>
                  <Textarea
                    id="about"
                    required
                    placeholder="Conte um pouco sobre você e seu conteúdo..."
                    value={formData.about}
                    onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                    className="bg-muted/20 min-h-[100px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="coupon">Sugestão de cupom *</Label>
                  <Input
                    id="coupon"
                    type="text"
                    required
                    placeholder="Ex: PIBE10, SEUNOME15..."
                    value={formData.couponSuggestion}
                    onChange={(e) => setFormData({ ...formData, couponSuggestion: e.target.value.toUpperCase() })}
                    className="bg-muted/20"
                  />
                </div>

                <div className="flex items-start space-x-2 pt-2">
                  <Checkbox
                    id="imageConsent"
                    checked={formData.imageConsent}
                    onCheckedChange={(checked) => setFormData({ ...formData, imageConsent: checked as boolean })}
                  />
                  <label
                    htmlFor="imageConsent"
                    className="text-sm text-muted-foreground leading-relaxed cursor-pointer"
                  >
                    Autorizo o uso da imagem em fotos, vídeos e outros materiais relacionados à Pibe. *
                  </label>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full text-base font-semibold bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  Finalizar inscrição
                </Button>
              </form>
            )}
          </div>

          {/* Progress indicator */}
          <div className="mt-6 flex justify-center gap-2">
            {["email", "verification", "personal", "address"].map((s, index) => (
              <div
                key={s}
                className={`h-2 rounded-full transition-all duration-300 ${
                  s === step
                    ? "w-8 bg-accent"
                    : index < ["email", "verification", "personal", "address"].indexOf(step)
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
