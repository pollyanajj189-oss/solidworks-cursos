import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Clock, Search, Star, Users } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

// Dados mockados dos cursos (depois virão do backend)
const cursosData = [
  {
    id: 1,
    titulo: "SolidWorks Básico",
    descricao: "Aprenda os fundamentos do SolidWorks e comece a criar seus primeiros projetos 3D",
    categoria: "Básico",
    duracao: "40 horas",
    alunos: 250,
    avaliacao: 4.8,
    preco: "R$ 497,00",
    imagem: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    titulo: "SolidWorks Avançado",
    descricao: "Domine técnicas avançadas de modelagem, montagens complexas e simulações",
    categoria: "Avançado",
    duracao: "60 horas",
    alunos: 180,
    avaliacao: 4.9,
    preco: "R$ 897,00",
    imagem: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    titulo: "Modelagem 3D Profissional",
    descricao: "Crie modelos 3D profissionais para indústria e manufatura",
    categoria: "Intermediário",
    duracao: "50 horas",
    alunos: 200,
    avaliacao: 4.7,
    preco: "R$ 697,00",
    imagem: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    titulo: "Simulação e Análise",
    descricao: "Aprenda a realizar simulações estruturais e análises de elementos finitos",
    categoria: "Avançado",
    duracao: "45 horas",
    alunos: 120,
    avaliacao: 4.9,
    preco: "R$ 797,00",
    imagem: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop"
  },
  {
    id: 5,
    titulo: "Design de Produtos",
    descricao: "Desenvolva produtos do conceito à fabricação usando SolidWorks",
    categoria: "Intermediário",
    duracao: "55 horas",
    alunos: 150,
    avaliacao: 4.8,
    preco: "R$ 747,00",
    imagem: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop"
  },
  {
    id: 6,
    titulo: "Desenho Técnico",
    descricao: "Crie desenhos técnicos profissionais e documentação de projetos",
    categoria: "Básico",
    duracao: "35 horas",
    alunos: 220,
    avaliacao: 4.6,
    preco: "R$ 447,00",
    imagem: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&h=300&fit=crop"
  },
];

export default function Cursos() {
  const [busca, setBusca] = useState("");
  const [categoriaFiltro, setCategoriaFiltro] = useState("todas");

  const cursosFiltrados = cursosData.filter((curso) => {
    const matchBusca = curso.titulo.toLowerCase().includes(busca.toLowerCase()) ||
                       curso.descricao.toLowerCase().includes(busca.toLowerCase());
    const matchCategoria = categoriaFiltro === "todas" || curso.categoria === categoriaFiltro;
    return matchBusca && matchCategoria;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <WhatsAppButton />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary/20 via-background to-background">
          <div className="container">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">
              Nossos Cursos de SolidWorks
            </h1>
            <p className="text-xl text-muted-foreground text-center max-w-2xl mx-auto">
              Escolha o curso ideal para seu nível e objetivos profissionais
            </p>
          </div>
        </section>

        {/* Filtros */}
        <section className="py-8 border-b border-border">
          <div className="container">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Buscar cursos..."
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={categoriaFiltro} onValueChange={setCategoriaFiltro}>
                <SelectTrigger className="w-full md:w-[200px]">
                  <SelectValue placeholder="Categoria" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas Categorias</SelectItem>
                  <SelectItem value="Básico">Básico</SelectItem>
                  <SelectItem value="Intermediário">Intermediário</SelectItem>
                  <SelectItem value="Avançado">Avançado</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        {/* Lista de Cursos */}
        <section className="py-16">
          <div className="container">
            {cursosFiltrados.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-xl text-muted-foreground">
                  Nenhum curso encontrado com os filtros selecionados.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {cursosFiltrados.map((curso) => (
                  <Card key={curso.id} className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={curso.imagem}
                        alt={curso.titulo}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <Badge>{curso.categoria}</Badge>
                        <div className="flex items-center gap-1 text-yellow-500">
                          <Star className="h-4 w-4 fill-current" />
                          <span className="text-sm font-medium">{curso.avaliacao}</span>
                        </div>
                      </div>
                      <CardTitle>{curso.titulo}</CardTitle>
                      <CardDescription>{curso.descricao}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{curso.duracao}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          <span>{curso.alunos} alunos</span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="flex items-center justify-between border-t border-border pt-4">
                      <div className="text-2xl font-bold text-primary">{curso.preco}</div>
                      <Button asChild>
                        <Link href={`/cursos/${curso.id}`}>Ver Detalhes</Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
