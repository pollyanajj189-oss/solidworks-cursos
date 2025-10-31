import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Quote, Star } from "lucide-react";

// Dados mockados (depois virão do backend)
const depoimentos = [
  {
    id: 1,
    nome: "Carlos Silva",
    cargo: "Engenheiro Mecânico",
    empresa: "Tech Industries",
    avatar: "https://i.pravatar.cc/150?img=12",
    avaliacao: 5,
    texto: "O curso de SolidWorks Avançado mudou completamente minha forma de trabalhar. Aprendi técnicas que uso diariamente na empresa e consegui uma promoção logo após concluir o curso!",
    curso: "SolidWorks Avançado"
  },
  {
    id: 2,
    nome: "Ana Paula Santos",
    cargo: "Designer de Produtos",
    empresa: "Creative Design Studio",
    avatar: "https://i.pravatar.cc/150?img=5",
    avaliacao: 5,
    texto: "Excelente didática! Os instrutores são muito pacientes e explicam tudo com clareza. Saí do zero e hoje consigo criar projetos complexos com confiança.",
    curso: "SolidWorks Básico"
  },
  {
    id: 3,
    nome: "Roberto Oliveira",
    cargo: "Projetista Industrial",
    empresa: "Metalúrgica São Paulo",
    avatar: "https://i.pravatar.cc/150?img=33",
    avaliacao: 5,
    texto: "Melhor investimento que fiz na minha carreira! O conteúdo é muito prático e aplicável. Recomendo para todos que querem se destacar no mercado.",
    curso: "Modelagem 3D Profissional"
  },
  {
    id: 4,
    nome: "Juliana Costa",
    cargo: "Engenheira Civil",
    empresa: "Construtora Horizonte",
    avatar: "https://i.pravatar.cc/150?img=9",
    avaliacao: 5,
    texto: "Os projetos práticos foram fundamentais para fixar o aprendizado. Hoje uso o SolidWorks em todos os meus projetos estruturais. Curso excepcional!",
    curso: "Simulação e Análise"
  },
  {
    id: 5,
    nome: "Fernando Almeida",
    cargo: "Técnico em Mecânica",
    empresa: "AutoParts Brasil",
    avatar: "https://i.pravatar.cc/150?img=68",
    avaliacao: 5,
    texto: "Suporte incrível! Sempre que tive dúvidas, fui prontamente atendido. O material didático é completo e os vídeos são de alta qualidade.",
    curso: "Desenho Técnico"
  },
  {
    id: 6,
    nome: "Mariana Ferreira",
    cargo: "Estudante de Engenharia",
    empresa: "Universidade Federal",
    avatar: "https://i.pravatar.cc/150?img=20",
    avaliacao: 5,
    texto: "Como estudante, esse curso foi essencial para complementar minha formação. Aprendi muito mais do que na faculdade e já estou aplicando em meu TCC!",
    curso: "Design de Produtos"
  },
  {
    id: 7,
    nome: "Paulo Henrique",
    cargo: "Gerente de Projetos",
    empresa: "Indústria Mecânica Ltda",
    avatar: "https://i.pravatar.cc/150?img=51",
    avaliacao: 5,
    texto: "Certificado reconhecido pelo mercado! Depois de concluir o curso, consegui uma vaga melhor e aumentei meu salário em 40%. Vale cada centavo!",
    curso: "SolidWorks Avançado"
  },
  {
    id: 8,
    nome: "Beatriz Lima",
    cargo: "Desenhista Projetista",
    empresa: "Projetos & Soluções",
    avatar: "https://i.pravatar.cc/150?img=16",
    avaliacao: 5,
    texto: "Plataforma excelente, fácil de usar e com conteúdo sempre atualizado. Os instrutores são profissionais experientes que realmente sabem ensinar.",
    curso: "SolidWorks Básico"
  },
  {
    id: 9,
    nome: "Ricardo Mendes",
    cargo: "Engenheiro de Produção",
    empresa: "Manufatura Inteligente",
    avatar: "https://i.pravatar.cc/150?img=60",
    avaliacao: 5,
    texto: "Curso completo e atualizado! Aprendi desde o básico até técnicas avançadas de simulação. Hoje sou referência em SolidWorks na minha empresa.",
    curso: "Simulação e Análise"
  }
];

export default function Depoimentos() {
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
                O que nossos alunos dizem
              </h1>
              <p className="text-xl text-muted-foreground">
                Histórias reais de profissionais que transformaram suas carreiras com nossos cursos
              </p>
            </div>
          </div>
        </section>

        {/* Estatísticas */}
        <section className="py-12 bg-card">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                <div className="text-muted-foreground">Alunos Satisfeitos</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">4.9</div>
                <div className="text-muted-foreground">Avaliação Média</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">98%</div>
                <div className="text-muted-foreground">Taxa de Satisfação</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">450+</div>
                <div className="text-muted-foreground">Avaliações 5 Estrelas</div>
              </div>
            </div>
          </div>
        </section>

        {/* Grid de Depoimentos */}
        <section className="py-16">
          <div className="container">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {depoimentos.map((depoimento) => (
                <Card key={depoimento.id} className="relative overflow-hidden hover:shadow-lg transition-shadow">
                  <Quote className="absolute top-4 right-4 h-12 w-12 text-primary/10" />
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4 mb-4">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={depoimento.avatar} alt={depoimento.nome} />
                        <AvatarFallback>{depoimento.nome.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{depoimento.nome}</h3>
                        <p className="text-sm text-muted-foreground">{depoimento.cargo}</p>
                        <p className="text-xs text-muted-foreground">{depoimento.empresa}</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-1 mb-3">
                      {Array.from({ length: depoimento.avaliacao }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                      ))}
                    </div>
                    
                    <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                      "{depoimento.texto}"
                    </p>
                    
                    <div className="text-xs text-primary font-medium">
                      Curso: {depoimento.curso}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-to-r from-primary/20 to-green-500/20">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Seja o próximo a transformar sua carreira
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Junte-se a centenas de profissionais satisfeitos e alcance seus objetivos
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/cursos"
                  className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8"
                >
                  Ver Cursos Disponíveis
                </a>
                <a
                  href="/contato"
                  className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-11 px-8"
                >
                  Falar com Especialista
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
