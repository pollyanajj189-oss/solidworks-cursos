import { drizzle } from "drizzle-orm/mysql2";
import { categories, courses, testimonials } from "./drizzle/schema.js";

const db = drizzle(process.env.DATABASE_URL);

async function seed() {
  console.log("🌱 Iniciando seed do banco de dados...");

  try {
    // Inserir Categorias
    console.log("Inserindo categorias...");
    await db.insert(categories).values([
      {
        name: "Básico",
        slug: "basico",
        description: "Cursos para iniciantes no SolidWorks"
      },
      {
        name: "Intermediário",
        slug: "intermediario",
        description: "Cursos para quem já tem conhecimento básico"
      },
      {
        name: "Avançado",
        slug: "avancado",
        description: "Cursos para profissionais experientes"
      }
    ]);

    // Inserir Cursos
    console.log("Inserindo cursos...");
    await db.insert(courses).values([
      {
        title: "SolidWorks Básico",
        slug: "solidworks-basico",
        description: "Aprenda os fundamentos do SolidWorks e comece a criar seus primeiros projetos 3D",
        fullDescription: "Este curso é perfeito para quem está começando no mundo da modelagem 3D com SolidWorks. Você aprenderá desde a interface básica até a criação de peças simples e montagens. Com uma abordagem prática e didática, você estará preparado para criar seus próprios projetos ao final do curso.",
        categoryId: 1,
        price: 49700,
        duration: "40 horas",
        level: "Básico",
        imageUrl: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=500&fit=crop",
        rating: 48,
        enrollmentCount: 250,
        isActive: 1,
        modules: JSON.stringify([
          "Introdução ao SolidWorks e Interface",
          "Sketching e Ferramentas 2D",
          "Modelagem 3D de Peças",
          "Montagens Básicas",
          "Desenhos Técnicos",
          "Projeto Final"
        ]),
        requirements: JSON.stringify([
          "Computador com Windows 10 ou superior",
          "SolidWorks instalado (versão 2020 ou superior)",
          "Conhecimentos básicos de informática",
          "Vontade de aprender"
        ]),
        learningPoints: JSON.stringify([
          "Criar peças 3D do zero",
          "Fazer montagens de componentes",
          "Gerar desenhos técnicos profissionais",
          "Usar ferramentas de sketch avançadas",
          "Aplicar materiais e aparências",
          "Exportar arquivos para manufatura"
        ])
      },
      {
        title: "SolidWorks Avançado",
        slug: "solidworks-avancado",
        description: "Domine técnicas avançadas de modelagem, montagens complexas e simulações",
        fullDescription: "Leve suas habilidades ao próximo nível com técnicas avançadas de modelagem paramétrica, simulações estruturais e otimização de projetos. Ideal para profissionais que desejam se destacar no mercado.",
        categoryId: 3,
        price: 89700,
        duration: "60 horas",
        level: "Avançado",
        imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&h=500&fit=crop",
        rating: 49,
        enrollmentCount: 180,
        isActive: 1,
        modules: JSON.stringify([
          "Modelagem Paramétrica Avançada",
          "Superfícies Complexas",
          "Montagens de Grande Porte",
          "Simulação Estrutural",
          "Análise de Elementos Finitos",
          "Otimização de Projetos"
        ]),
        requirements: JSON.stringify([
          "Conhecimento intermediário de SolidWorks",
          "Experiência com modelagem 3D",
          "Computador com bom desempenho",
          "SolidWorks Premium instalado"
        ]),
        learningPoints: JSON.stringify([
          "Criar modelos paramétricos complexos",
          "Realizar simulações estruturais",
          "Otimizar projetos para manufatura",
          "Trabalhar com superfícies avançadas",
          "Gerenciar grandes montagens",
          "Análise de falhas e tensões"
        ])
      },
      {
        title: "Modelagem 3D Profissional",
        slug: "modelagem-3d-profissional",
        description: "Crie modelos 3D profissionais para indústria e manufatura",
        fullDescription: "Aprenda técnicas profissionais de modelagem 3D aplicadas à indústria. Desenvolva projetos reais e construa um portfólio sólido.",
        categoryId: 2,
        price: 69700,
        duration: "50 horas",
        level: "Intermediário",
        imageUrl: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&h=500&fit=crop",
        rating: 47,
        enrollmentCount: 200,
        isActive: 1,
        modules: JSON.stringify([
          "Técnicas de Modelagem Industrial",
          "Projetos Mecânicos",
          "Tolerâncias e Ajustes",
          "Documentação Técnica",
          "Projeto de Ferramentas",
          "Portfólio Profissional"
        ]),
        requirements: JSON.stringify([
          "SolidWorks Básico concluído",
          "Noções de desenho técnico",
          "Computador adequado",
          "Dedicação de 10h semanais"
        ]),
        learningPoints: JSON.stringify([
          "Modelar peças industriais",
          "Aplicar tolerâncias corretamente",
          "Criar documentação profissional",
          "Desenvolver projetos reais",
          "Construir portfólio",
          "Preparar arquivos para produção"
        ])
      },
      {
        title: "Simulação e Análise",
        slug: "simulacao-e-analise",
        description: "Aprenda a realizar simulações estruturais e análises de elementos finitos",
        fullDescription: "Domine as ferramentas de simulação do SolidWorks para validar seus projetos antes da fabricação. Aprenda análise estrutural, térmica e de fluxo.",
        categoryId: 3,
        price: 79700,
        duration: "45 horas",
        level: "Avançado",
        imageUrl: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=500&fit=crop",
        rating: 49,
        enrollmentCount: 120,
        isActive: 1,
        modules: JSON.stringify([
          "Introdução à Simulação",
          "Análise Estrutural Linear",
          "Análise Não-Linear",
          "Análise Térmica",
          "Análise de Fluxo",
          "Otimização Topológica"
        ]),
        requirements: JSON.stringify([
          "SolidWorks Avançado",
          "Conhecimentos de resistência dos materiais",
          "SolidWorks Simulation instalado",
          "Computador de alto desempenho"
        ]),
        learningPoints: JSON.stringify([
          "Realizar análises estruturais",
          "Validar projetos virtualmente",
          "Otimizar geometrias",
          "Análise de fadiga",
          "Simulação de fluxo",
          "Reduzir custos de prototipagem"
        ])
      },
      {
        title: "Design de Produtos",
        slug: "design-de-produtos",
        description: "Desenvolva produtos do conceito à fabricação usando SolidWorks",
        fullDescription: "Aprenda o processo completo de desenvolvimento de produtos, desde o conceito inicial até a fabricação, usando metodologias profissionais.",
        categoryId: 2,
        price: 74700,
        duration: "55 horas",
        level: "Intermediário",
        imageUrl: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&h=500&fit=crop",
        rating: 48,
        enrollmentCount: 150,
        isActive: 1,
        modules: JSON.stringify([
          "Processo de Design",
          "Conceituação e Sketching",
          "Prototipagem Virtual",
          "Design for Manufacturing",
          "Renderização Fotorrealística",
          "Apresentação de Projetos"
        ]),
        requirements: JSON.stringify([
          "Conhecimento básico de SolidWorks",
          "Criatividade e visão de design",
          "Computador adequado",
          "SolidWorks Visualize (opcional)"
        ]),
        learningPoints: JSON.stringify([
          "Desenvolver produtos do zero",
          "Aplicar metodologias de design",
          "Criar renderizações realistas",
          "Preparar para manufatura",
          "Apresentar projetos profissionalmente",
          "Trabalhar com equipes multidisciplinares"
        ])
      },
      {
        title: "Desenho Técnico",
        slug: "desenho-tecnico",
        description: "Crie desenhos técnicos profissionais e documentação de projetos",
        fullDescription: "Aprenda a criar documentação técnica completa e profissional seguindo normas ABNT e internacionais.",
        categoryId: 1,
        price: 44700,
        duration: "35 horas",
        level: "Básico",
        imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&h=500&fit=crop",
        rating: 46,
        enrollmentCount: 220,
        isActive: 1,
        modules: JSON.stringify([
          "Normas de Desenho Técnico",
          "Vistas e Projeções",
          "Cotagem e Tolerâncias",
          "Cortes e Seções",
          "Detalhamento de Montagens",
          "Lista de Materiais"
        ]),
        requirements: JSON.stringify([
          "Conhecimentos básicos de SolidWorks",
          "Noções de geometria",
          "Computador com Windows",
          "Interesse em desenho técnico"
        ]),
        learningPoints: JSON.stringify([
          "Criar desenhos técnicos normalizados",
          "Aplicar cotagem corretamente",
          "Gerar vistas e cortes",
          "Criar listas de materiais",
          "Documentar projetos",
          "Seguir normas técnicas"
        ])
      }
    ]);

    // Inserir Depoimentos Aprovados
    console.log("Inserindo depoimentos...");
    await db.insert(testimonials).values([
      {
        userId: 1,
        courseId: 2,
        name: "Carlos Silva",
        role: "Engenheiro Mecânico",
        company: "Tech Industries",
        avatarUrl: "https://i.pravatar.cc/150?img=12",
        rating: 5,
        content: "O curso de SolidWorks Avançado mudou completamente minha forma de trabalhar. Aprendi técnicas que uso diariamente na empresa e consegui uma promoção logo após concluir o curso!",
        isApproved: 1
      },
      {
        userId: 1,
        courseId: 1,
        name: "Ana Paula Santos",
        role: "Designer de Produtos",
        company: "Creative Design Studio",
        avatarUrl: "https://i.pravatar.cc/150?img=5",
        rating: 5,
        content: "Excelente didática! Os instrutores são muito pacientes e explicam tudo com clareza. Saí do zero e hoje consigo criar projetos complexos com confiança.",
        isApproved: 1
      },
      {
        userId: 1,
        courseId: 3,
        name: "Roberto Oliveira",
        role: "Projetista Industrial",
        company: "Metalúrgica São Paulo",
        avatarUrl: "https://i.pravatar.cc/150?img=33",
        rating: 5,
        content: "Melhor investimento que fiz na minha carreira! O conteúdo é muito prático e aplicável. Recomendo para todos que querem se destacar no mercado.",
        isApproved: 1
      }
    ]);

    console.log("✅ Seed concluído com sucesso!");
  } catch (error) {
    console.error("❌ Erro ao executar seed:", error);
    throw error;
  }
}

seed();
