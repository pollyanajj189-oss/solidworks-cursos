import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HelpCircle } from "lucide-react";
import { Link } from "wouter";

const faqData = [
  {
    categoria: "Sobre os Cursos",
    perguntas: [
      {
        pergunta: "Preciso ter experiência prévia para fazer os cursos?",
        resposta: "Não! Oferecemos cursos para todos os níveis. Se você é iniciante, recomendamos começar pelo curso SolidWorks Básico. Para quem já tem conhecimento, temos cursos intermediários e avançados."
      },
      {
        pergunta: "Quanto tempo tenho para concluir o curso?",
        resposta: "Você tem acesso vitalício ao curso! Pode estudar no seu próprio ritmo, pausar e retomar quando quiser. Não há prazo para conclusão."
      },
      {
        pergunta: "Os cursos são atualizados?",
        resposta: "Sim! Mantemos todo o conteúdo atualizado com as versões mais recentes do SolidWorks. Você sempre terá acesso às atualizações sem custo adicional."
      },
      {
        pergunta: "Recebo certificado ao concluir?",
        resposta: "Sim! Ao concluir o curso e passar na avaliação final, você receberá um certificado digital reconhecido pelo mercado, que pode ser compartilhado no LinkedIn e em seu currículo."
      }
    ]
  },
  {
    categoria: "Pagamento e Matrícula",
    perguntas: [
      {
        pergunta: "Quais formas de pagamento são aceitas?",
        resposta: "Aceitamos cartão de crédito (parcelamento em até 12x), PIX, boleto bancário e transferência bancária. O acesso é liberado imediatamente após confirmação do pagamento."
      },
      {
        pergunta: "Posso parcelar o curso?",
        resposta: "Sim! Você pode parcelar em até 12x no cartão de crédito sem juros. Para outras formas de pagamento, consulte nosso time comercial."
      },
      {
        pergunta: "Existe garantia de reembolso?",
        resposta: "Sim! Oferecemos garantia incondicional de 7 dias. Se não ficar satisfeito com o curso, devolvemos 100% do seu investimento, sem perguntas."
      },
      {
        pergunta: "Como funciona o processo de matrícula?",
        resposta: "É muito simples! Escolha o curso desejado, clique em 'Matricular Agora', preencha seus dados e escolha a forma de pagamento. Você receberá um email com as instruções de acesso."
      }
    ]
  },
  {
    categoria: "Suporte e Acompanhamento",
    perguntas: [
      {
        pergunta: "Terei suporte durante o curso?",
        resposta: "Sim! Oferecemos suporte 24/7 através de chat, email e WhatsApp. Nossa equipe está sempre pronta para tirar suas dúvidas sobre o conteúdo do curso."
      },
      {
        pergunta: "Posso tirar dúvidas com os instrutores?",
        resposta: "Claro! Você pode enviar suas dúvidas diretamente aos instrutores através da plataforma. Eles respondem em até 24 horas úteis."
      },
      {
        pergunta: "Existe comunidade de alunos?",
        resposta: "Sim! Temos um grupo exclusivo no WhatsApp e um fórum na plataforma onde você pode interagir com outros alunos, compartilhar projetos e trocar experiências."
      },
      {
        pergunta: "Posso solicitar mentoria individual?",
        resposta: "Sim! Oferecemos sessões de mentoria individual como serviço adicional. Entre em contato com nosso time comercial para saber mais sobre valores e disponibilidade."
      }
    ]
  },
  {
    categoria: "Requisitos Técnicos",
    perguntas: [
      {
        pergunta: "Preciso ter o SolidWorks instalado?",
        resposta: "Sim, você precisará do SolidWorks instalado para praticar. Recomendamos a versão 2020 ou superior. Se não tiver, orientamos sobre como obter uma licença educacional ou trial."
      },
      {
        pergunta: "Qual configuração mínima do computador?",
        resposta: "Recomendamos: Windows 10 ou 11, processador Intel i5 ou superior, 16GB de RAM, placa de vídeo dedicada com 2GB, e 20GB de espaço em disco. Para especificações detalhadas, consulte o site oficial do SolidWorks."
      },
      {
        pergunta: "Posso acessar pelo celular ou tablet?",
        resposta: "Você pode assistir às aulas pelo celular ou tablet, mas para praticar no SolidWorks, é necessário um computador com Windows que atenda aos requisitos mínimos."
      },
      {
        pergunta: "Preciso de internet rápida?",
        resposta: "Para assistir às aulas, recomendamos conexão de pelo menos 5 Mbps. As aulas podem ser baixadas para assistir offline posteriormente."
      }
    ]
  }
];

export default function FAQ() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <WhatsAppButton />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary/20 via-background to-background">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <HelpCircle className="h-16 w-16 mx-auto mb-6 text-primary" />
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Perguntas Frequentes
              </h1>
              <p className="text-xl text-muted-foreground">
                Tire suas dúvidas sobre nossos cursos, pagamento, suporte e muito mais
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="py-16">
          <div className="container max-w-4xl">
            <div className="space-y-12">
              {faqData.map((categoria, catIndex) => (
                <div key={catIndex}>
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <div className="h-1 w-12 bg-primary rounded" />
                    {categoria.categoria}
                  </h2>
                  <Accordion type="single" collapsible className="space-y-4">
                    {categoria.perguntas.map((item, index) => (
                      <AccordionItem
                        key={index}
                        value={`${catIndex}-${index}`}
                        className="border border-border rounded-lg px-6 bg-card"
                      >
                        <AccordionTrigger className="text-left hover:no-underline">
                          <span className="font-semibold">{item.pergunta}</span>
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground leading-relaxed">
                          {item.resposta}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ainda tem dúvidas? */}
        <section className="py-16 bg-card">
          <div className="container">
            <Card className="max-w-3xl mx-auto border-primary/20">
              <CardContent className="pt-6">
                <div className="text-center">
                  <h2 className="text-3xl font-bold mb-4">
                    Ainda tem dúvidas?
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Nossa equipe está pronta para ajudar! Entre em contato conosco através dos canais abaixo:
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button asChild size="lg">
                      <Link href="/contato">Enviar Mensagem</Link>
                    </Button>
                    <Button asChild size="lg" variant="outline">
                      <a
                        href="https://wa.me/5571999163467"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        WhatsApp
                      </a>
                    </Button>
                  </div>
                  <div className="mt-6 text-sm text-muted-foreground">
                    <p>Email: comercial@mprojetosbr.com</p>
                    <p>Telefone: +55 71 99916-3467</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
