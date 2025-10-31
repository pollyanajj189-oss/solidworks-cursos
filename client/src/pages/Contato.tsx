import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Contato() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    assunto: "",
    mensagem: ""
  });
  const [enviando, setEnviando] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const submitContact = trpc.contact.submit.useMutation({
    onSuccess: () => {
      toast.success("Mensagem enviada com sucesso! Entraremos em contato em breve.");
      setFormData({
        nome: "",
        email: "",
        telefone: "",
        assunto: "",
        mensagem: ""
      });
      setEnviando(false);
    },
    onError: (error) => {
      toast.error("Erro ao enviar mensagem. Tente novamente.");
      setEnviando(false);
    }
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnviando(true);

    submitContact.mutate({
      name: formData.nome,
      email: formData.email,
      phone: formData.telefone,
      subject: formData.assunto,
      message: formData.mensagem
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <WhatsAppButton />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary/20 via-background to-background">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Entre em Contato
              </h1>
              <p className="text-xl text-muted-foreground">
                Estamos aqui para ajudar! Envie sua mensagem e responderemos o mais breve possível
              </p>
            </div>
          </div>
        </section>

        {/* Conteúdo Principal */}
        <section className="py-16">
          <div className="container">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Formulário */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Envie sua Mensagem</CardTitle>
                    <CardDescription>
                      Preencha o formulário abaixo e nossa equipe entrará em contato
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="nome">Nome Completo *</Label>
                          <Input
                            id="nome"
                            name="nome"
                            type="text"
                            placeholder="Seu nome"
                            value={formData.nome}
                            onChange={handleChange}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="seu@email.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="telefone">Telefone</Label>
                          <Input
                            id="telefone"
                            name="telefone"
                            type="tel"
                            placeholder="(00) 00000-0000"
                            value={formData.telefone}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="assunto">Assunto *</Label>
                          <Input
                            id="assunto"
                            name="assunto"
                            type="text"
                            placeholder="Sobre o que deseja falar?"
                            value={formData.assunto}
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="mensagem">Mensagem *</Label>
                        <Textarea
                          id="mensagem"
                          name="mensagem"
                          placeholder="Escreva sua mensagem aqui..."
                          rows={6}
                          value={formData.mensagem}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <Button type="submit" size="lg" disabled={enviando} className="w-full md:w-auto">
                        {enviando ? "Enviando..." : "Enviar Mensagem"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Informações de Contato */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Informações de Contato</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Mail className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium mb-1">Email</p>
                        <a
                          href="mailto:comercial@mprojetosbr.com"
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          comercial@mprojetosbr.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium mb-1">Telefone / WhatsApp</p>
                        <a
                          href="tel:+5571999163467"
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          +55 71 99916-3467
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium mb-1">Localização</p>
                        <p className="text-muted-foreground">
                          Lauro de Freitas - BA<br />
                          Brasil
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Horário de Atendimento</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Segunda a Sexta</span>
                        <span className="font-medium">8h - 18h</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Sábado</span>
                        <span className="font-medium">9h - 13h</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Domingo</span>
                        <span className="font-medium">Fechado</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-4">
                      * Suporte online 24/7 através da plataforma
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-primary/10 to-green-500/10 border-primary/20">
                  <CardContent className="pt-6">
                    <h3 className="font-semibold mb-2">Atendimento Rápido</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Precisa de uma resposta imediata? Entre em contato pelo WhatsApp!
                    </p>
                    <Button asChild className="w-full">
                      <a
                        href="https://wa.me/5571999163467"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Abrir WhatsApp
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
