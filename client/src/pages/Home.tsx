import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, BookOpen, Clock, Users } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <WhatsAppButton />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background" />
          <div className="container relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-green-400 bg-clip-text text-transparent">
                Domine o SolidWorks e Transforme sua Carreira
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Cursos e mentorias profissionais de SolidWorks com instrutores experientes. 
                Aprenda modelagem 3D, simulação e design de produtos do básico ao avançado.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="text-lg">
                  <Link href="/cursos">Explorar Cursos</Link>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-lg"
                  onClick={() => window.open('https://wa.me/5571999163467?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20os%20cursos%20de%20SolidWorks', '_blank')}
                >
                  Falar com Especialista
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Estatísticas */}
        <section className="py-16 bg-card">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <Users className="h-12 w-12 mx-auto mb-4 text-primary" />
                <div className="text-4xl font-bold text-foreground mb-2">500+</div>
                <div className="text-muted-foreground">Alunos Formados</div>
              </div>
              <div className="text-center">
                <BookOpen className="h-12 w-12 mx-auto mb-4 text-primary" />
                <div className="text-4xl font-bold text-foreground mb-2">15+</div>
                <div className="text-muted-foreground">Cursos Disponíveis</div>
              </div>
              <div className="text-center">
                <Award className="h-12 w-12 mx-auto mb-4 text-primary" />
                <div className="text-4xl font-bold text-foreground mb-2">98%</div>
                <div className="text-muted-foreground">Satisfação</div>
              </div>
              <div className="text-center">
                <Clock className="h-12 w-12 mx-auto mb-4 text-primary" />
                <div className="text-4xl font-bold text-foreground mb-2">24/7</div>
                <div className="text-muted-foreground">Suporte Online</div>
              </div>
            </div>
          </div>
        </section>

        {/* Por que escolher nossos cursos */}
        <section className="py-20">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Por que escolher nossos cursos?
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Oferecemos a melhor experiência de aprendizado em SolidWorks do mercado
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Instrutores Certificados</CardTitle>
                  <CardDescription>
                    Aprenda com profissionais certificados pela Dassault Systèmes com anos de experiência
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Projetos Práticos</CardTitle>
                  <CardDescription>
                    Desenvolva projetos reais do mercado e construa um portfólio profissional
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Certificado Reconhecido</CardTitle>
                  <CardDescription>
                    Receba certificado de conclusão reconhecido pelo mercado de trabalho
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-20 bg-gradient-to-r from-primary/20 to-green-500/20">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Pronto para começar sua jornada?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Junte-se a centenas de profissionais que transformaram suas carreiras com nossos cursos
              </p>
              <Button asChild size="lg" className="text-lg">
                <Link href="/cursos">Ver Todos os Cursos</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
