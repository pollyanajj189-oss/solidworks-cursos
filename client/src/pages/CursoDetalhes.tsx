import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Award, BookOpen, CheckCircle, Clock, Star, Users, Video } from "lucide-react";
import { useRoute } from "wouter";

// Dados mockados (depois virão do backend)
const cursosData: Record<string, any> = {
  "1": {
    id: 1,
    titulo: "SolidWorks Básico",
    descricao: "Aprenda os fundamentos do SolidWorks e comece a criar seus primeiros projetos 3D",
    categoria: "Básico",
    duracao: "40 horas",
    alunos: 250,
    avaliacao: 4.8,
    preco: "R$ 497,00",
    imagem: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=500&fit=crop",
    descricaoCompleta: "Este curso é perfeito para quem está começando no mundo da modelagem 3D com SolidWorks. Você aprenderá desde a interface básica até a criação de peças simples e montagens. Com uma abordagem prática e didática, você estará preparado para criar seus próprios projetos ao final do curso.",
    modulos: [
      "Introdução ao SolidWorks e Interface",
      "Sketching e Ferramentas 2D",
      "Modelagem 3D de Peças",
      "Montagens Básicas",
      "Desenhos Técnicos",
      "Projeto Final"
    ],
    requisitos: [
      "Computador com Windows 10 ou superior",
      "SolidWorks instalado (versão 2020 ou superior)",
      "Conhecimentos básicos de informática",
      "Vontade de aprender"
    ],
    oquevaiaprender: [
      "Criar peças 3D do zero",
      "Fazer montagens de componentes",
      "Gerar desenhos técnicos profissionais",
      "Usar ferramentas de sketch avançadas",
      "Aplicar materiais e aparências",
      "Exportar arquivos para manufatura"
    ]
  }
};

export default function CursoDetalhes() {
  const [, params] = useRoute("/cursos/:id");
  const cursoId = params?.id || "1";
  const curso = cursosData[cursoId] || cursosData["1"];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <WhatsAppButton />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-12 bg-gradient-to-br from-primary/20 via-background to-background">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <Badge className="mb-4">{curso.categoria}</Badge>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  {curso.titulo}
                </h1>
                <p className="text-xl text-muted-foreground mb-6">
                  {curso.descricao}
                </p>
                <div className="flex flex-wrap items-center gap-6 mb-6">
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-500 fill-current" />
                    <span className="font-semibold">{curso.avaliacao}</span>
                    <span className="text-muted-foreground">(120 avaliações)</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="h-5 w-5" />
                    <span>{curso.alunos} alunos</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-5 w-5" />
                    <span>{curso.duracao}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-3xl font-bold text-primary">{curso.preco}</div>
                  <Button size="lg">Matricular Agora</Button>
                </div>
              </div>
              <div className="aspect-video rounded-lg overflow-hidden shadow-2xl">
                <img
                  src={curso.imagem}
                  alt={curso.titulo}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Conteúdo Principal */}
        <section className="py-16">
          <div className="container">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Coluna Principal */}
              <div className="lg:col-span-2 space-y-8">
                {/* Sobre o Curso */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-6 w-6 text-primary" />
                      Sobre o Curso
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {curso.descricaoCompleta}
                    </p>
                  </CardContent>
                </Card>

                {/* O que você vai aprender */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="h-6 w-6 text-primary" />
                      O que você vai aprender
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {curso.oquevaiaprender.map((item: string, index: number) => (
                        <div key={index} className="flex items-start gap-2">
                          <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{item}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Conteúdo do Curso */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Video className="h-6 w-6 text-primary" />
                      Conteúdo do Curso
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {curso.modulos.map((modulo: string, index: number) => (
                        <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-semibold text-sm">
                            {index + 1}
                          </div>
                          <span className="font-medium">{modulo}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Card de Matrícula */}
                <Card className="sticky top-20">
                  <CardHeader>
                    <CardTitle>Comece Agora</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-3xl font-bold text-primary">{curso.preco}</div>
                    <Button className="w-full" size="lg">Matricular Agora</Button>
                    <Separator />
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Duração</span>
                        <span className="font-medium">{curso.duracao}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Nível</span>
                        <span className="font-medium">{curso.categoria}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Alunos</span>
                        <span className="font-medium">{curso.alunos}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Certificado</span>
                        <span className="font-medium">Sim</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Requisitos */}
                <Card>
                  <CardHeader>
                    <CardTitle>Requisitos</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {curso.requisitos.map((req: string, index: number) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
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
