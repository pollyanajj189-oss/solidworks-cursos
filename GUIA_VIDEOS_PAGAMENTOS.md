# Guia de Implementação - Sistema de Vídeos e Pagamentos

Este guia detalha como implementar o sistema completo de upload de vídeos, player protegido e gateway de pagamento no projeto.

## Status Atual

✅ **Já Implementado:**
- Banco de dados com tabelas: `lessons`, `lesson_progress`, `payments`
- Schema completo para vídeos, progresso e pagamentos
- Frontend completo (6 páginas públicas)
- Painel admin completo (5 páginas)
- Sistema de autenticação e controle de acesso

🚧 **Falta Implementar:**
- Upload de vídeos para S3
- Player de vídeo com controle de acesso
- Integração com gateway de pagamento (Stripe)
- Área do aluno ("Meus Cursos")
- Sistema de progresso de aulas

---

## Parte 1: Sistema de Upload de Vídeos para S3

### 1.1 Instalar Dependências

```bash
cd /home/ubuntu/solidworks-cursos
pnpm add @aws-sdk/client-s3 @aws-sdk/s3-request-presigner
```

### 1.2 Criar Funções de Banco de Dados para Aulas

Adicionar no arquivo `server/db.ts`:

```typescript
// ===== LESSONS =====
export async function getLessonsByCourse(courseId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db
    .select()
    .from(lessons)
    .where(eq(lessons.courseId, courseId))
    .orderBy(lessons.order);
}

export async function getLessonById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(lessons).where(eq(lessons.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createLesson(lesson: InsertLesson) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(lessons).values(lesson);
}

export async function updateLesson(id: number, updates: Partial<InsertLesson>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(lessons).set(updates).where(eq(lessons.id, id));
}

export async function deleteLesson(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(lessons).where(eq(lessons.id, id));
}
```

### 1.3 Adicionar Rotas da API para Aulas

Adicionar no arquivo `server/routers.ts`:

```typescript
lessons: router({
  // Listar aulas de um curso (público para preview, protegido para completo)
  getByCourse: publicProcedure
    .input(z.object({ courseId: z.number() }))
    .query(async ({ input, ctx }) => {
      const { getLessonsByCourse } = await import("./db");
      const allLessons = await getLessonsByCourse(input.courseId);
      
      // Se não estiver autenticado, retorna apenas previews
      if (!ctx.user) {
        return allLessons.filter(lesson => lesson.isPreview);
      }
      
      // Verificar se o usuário tem acesso ao curso
      const { getUserEnrollments } = await import("./db");
      const enrollments = await getUserEnrollments(ctx.user.id);
      const hasAccess = enrollments.some(
        e => e.courseId === input.courseId && e.status === "active"
      );
      
      if (hasAccess || ctx.user.role === "admin") {
        return allLessons;
      }
      
      return allLessons.filter(lesson => lesson.isPreview);
    }),
  
  // Admin: Criar aula
  create: protectedProcedure
    .input(z.object({
      courseId: z.number(),
      title: z.string(),
      description: z.string().optional(),
      videoUrl: z.string(),
      duration: z.number().optional(),
      order: z.number(),
      isPreview: z.boolean().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new Error("Acesso negado");
      }
      const { createLesson } = await import("./db");
      return await createLesson(input);
    }),
  
  // Admin: Atualizar aula
  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      title: z.string().optional(),
      description: z.string().optional(),
      videoUrl: z.string().optional(),
      duration: z.number().optional(),
      order: z.number().optional(),
      isPreview: z.boolean().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new Error("Acesso negado");
      }
      const { id, ...updates } = input;
      const { updateLesson } = await import("./db");
      return await updateLesson(id, updates);
    }),
  
  // Admin: Excluir aula
  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input, ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new Error("Acesso negado");
      }
      const { deleteLesson } = await import("./db");
      return await deleteLesson(input.id);
    }),
}),
```

### 1.4 Criar Página de Gerenciamento de Aulas no Admin

Criar arquivo `client/src/pages/admin/Aulas.tsx`:

```typescript
import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { Loader2, Plus, Trash2, Upload } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function AulasAdmin() {
  const { user, loading: authLoading } = useAuth();
  const [selectedCourse, setSelectedCourse] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  
  const { data: courses } = trpc.courses.listAll.useQuery();
  const { data: lessons, refetch } = trpc.lessons.getByCourse.useQuery(
    { courseId: selectedCourse! },
    { enabled: !!selectedCourse }
  );
  
  const createLesson = trpc.lessons.create.useMutation({
    onSuccess: () => {
      toast.success("Aula criada com sucesso!");
      refetch();
    },
  });
  
  const deleteLesson = trpc.lessons.delete.useMutation({
    onSuccess: () => {
      toast.success("Aula excluída!");
      refetch();
    },
  });
  
  const handleVideoUpload = async (file: File) => {
    if (!selectedCourse) {
      toast.error("Selecione um curso primeiro");
      return;
    }
    
    setUploading(true);
    try {
      // 1. Upload do vídeo para S3
      const formData = new FormData();
      formData.append("file", file);
      formData.append("courseId", selectedCourse.toString());
      
      const response = await fetch("/api/upload-video", {
        method: "POST",
        body: formData,
      });
      
      if (!response.ok) throw new Error("Erro no upload");
      
      const { videoUrl, duration } = await response.json();
      
      // 2. Criar aula no banco
      await createLesson.mutateAsync({
        courseId: selectedCourse,
        title: file.name.replace(/\.[^/.]+$/, ""), // Remove extensão
        videoUrl,
        duration,
        order: (lessons?.length || 0) + 1,
      });
      
      toast.success("Vídeo enviado com sucesso!");
    } catch (error) {
      toast.error("Erro ao enviar vídeo");
      console.error(error);
    } finally {
      setUploading(false);
    }
  };
  
  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </DashboardLayout>
    );
  }
  
  if (!user || user.role !== "admin") {
    return (
      <DashboardLayout>
        <Card>
          <CardHeader>
            <CardTitle>Acesso Negado</CardTitle>
          </CardHeader>
        </Card>
      </DashboardLayout>
    );
  }
  
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Gerenciar Aulas</h1>
          <p className="text-muted-foreground mt-2">
            Faça upload e organize as aulas dos cursos
          </p>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Selecionar Curso</CardTitle>
            <CardDescription>Escolha o curso para gerenciar as aulas</CardDescription>
          </CardHeader>
          <CardContent>
            <select
              className="w-full p-2 border rounded-md"
              value={selectedCourse || ""}
              onChange={(e) => setSelectedCourse(Number(e.target.value))}
            >
              <option value="">Selecione um curso</option>
              {courses?.map((course: any) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>
          </CardContent>
        </Card>
        
        {selectedCourse && (
          <>
            <Card>
              <CardHeader>
                <CardTitle>Upload de Vídeo</CardTitle>
                <CardDescription>
                  Formatos aceitos: MP4, WebM (máx. 500MB)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed rounded-lg p-8 text-center">
                  <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <Input
                    type="file"
                    accept="video/mp4,video/webm"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleVideoUpload(file);
                    }}
                    disabled={uploading}
                  />
                  {uploading && (
                    <p className="mt-4 text-sm text-muted-foreground">
                      Enviando vídeo...
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Aulas do Curso ({lessons?.length || 0})</CardTitle>
              </CardHeader>
              <CardContent>
                {!lessons || lessons.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    Nenhuma aula cadastrada
                  </p>
                ) : (
                  <div className="space-y-2">
                    {lessons.map((lesson: any) => (
                      <div
                        key={lesson.id}
                        className="flex items-center justify-between p-4 border rounded-lg"
                      >
                        <div>
                          <h3 className="font-medium">{lesson.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            Ordem: {lesson.order} | Duração: {lesson.duration}s
                            {lesson.isPreview && " | Preview"}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            if (confirm("Excluir esta aula?")) {
                              deleteLesson.mutate({ id: lesson.id });
                            }
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
```

### 1.5 Criar Endpoint de Upload no Backend

Criar arquivo `server/upload.ts`:

```typescript
import { Router } from "express";
import multer from "multer";
import { storagePut } from "./storage";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 500 * 1024 * 1024 }, // 500MB
});

export const uploadRouter = Router();

uploadRouter.post("/upload-video", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Nenhum arquivo enviado" });
    }
    
    const { courseId } = req.body;
    if (!courseId) {
      return res.status(400).json({ error: "courseId é obrigatório" });
    }
    
    // Gerar nome único para o arquivo
    const timestamp = Date.now();
    const randomSuffix = Math.random().toString(36).substring(7);
    const extension = req.file.originalname.split(".").pop();
    const fileKey = `courses/${courseId}/videos/${timestamp}-${randomSuffix}.${extension}`;
    
    // Upload para S3
    const { url } = await storagePut(
      fileKey,
      req.file.buffer,
      req.file.mimetype
    );
    
    // TODO: Extrair duração do vídeo (opcional, requer ffmpeg)
    const duration = 0; // Placeholder
    
    res.json({ videoUrl: url, duration });
  } catch (error) {
    console.error("Erro no upload:", error);
    res.status(500).json({ error: "Erro ao fazer upload" });
  }
});
```

Registrar no `server/_core/index.ts`:

```typescript
import { uploadRouter } from "../upload";

// ... depois das outras rotas
app.use("/api", uploadRouter);
```

---

## Parte 2: Player de Vídeo Protegido

### 2.1 Criar Componente de Player

Criar arquivo `client/src/components/VideoPlayer.tsx`:

```typescript
import { useEffect, useRef, useState } from "react";

interface VideoPlayerProps {
  videoUrl: string;
  onProgress?: (watchedDuration: number) => void;
  onComplete?: () => void;
}

export function VideoPlayer({ videoUrl, onProgress, onComplete }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    
    const handleTimeUpdate = () => {
      onProgress?.(Math.floor(video.currentTime));
      
      // Marcar como completo se assistiu 90%
      if (video.currentTime / video.duration > 0.9) {
        onComplete?.();
      }
    };
    
    video.addEventListener("timeupdate", handleTimeUpdate);
    return () => video.removeEventListener("timeupdate", handleTimeUpdate);
  }, [onProgress, onComplete]);
  
  return (
    <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden">
      <video
        ref={videoRef}
        src={videoUrl}
        controls
        controlsList="nodownload" // Desabilita download
        className="w-full h-full"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
    </div>
  );
}
```

### 2.2 Criar Página "Meus Cursos"

Criar arquivo `client/src/pages/MeusCursos.tsx`:

```typescript
import { useAuth } from "@/_core/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Loader2 } from "lucide-react";
import { Link } from "wouter";

export default function MeusCursos() {
  const { user, loading: authLoading } = useAuth();
  const { data: enrollments, isLoading } = trpc.admin.enrollments.list.useQuery(
    undefined,
    { enabled: !!user }
  );
  
  if (authLoading || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }
  
  if (!user) {
    return (
      <div className="container py-12">
        <Card>
          <CardHeader>
            <CardTitle>Acesso Restrito</CardTitle>
            <CardDescription>Faça login para ver seus cursos</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }
  
  const myCourses = enrollments?.filter((e: any) => e.userId === user.id && e.status === "active");
  
  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold mb-8">Meus Cursos</h1>
      
      {!myCourses || myCourses.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Nenhum curso matriculado</CardTitle>
            <CardDescription>
              <Link href="/cursos" className="text-primary hover:underline">
                Explore nossos cursos
              </Link>
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {myCourses.map((enrollment: any) => (
            <Card key={enrollment.id}>
              <CardHeader>
                <CardTitle>{enrollment.courseName}</CardTitle>
                <CardDescription>
                  Progresso: {enrollment.progress || 0}%
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href={`/curso/${enrollment.courseId}/aulas`}>
                  <button className="w-full bg-primary text-primary-foreground px-4 py-2 rounded-md">
                    Continuar Assistindo
                  </button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
```

---

## Parte 3: Sistema de Pagamentos com Stripe

### 3.1 Configurar Stripe

```bash
pnpm add stripe @stripe/stripe-js
```

Adicionar variáveis de ambiente:

```env
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### 3.2 Criar Serviço de Pagamento

Criar arquivo `server/payment.ts`:

```typescript
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2023-10-16",
});

export async function createCheckoutSession(
  courseId: number,
  courseTitle: string,
  price: number,
  userId: number
) {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency: "brl",
          product_data: {
            name: courseTitle,
          },
          unit_amount: price * 100, // Converter para centavos
        },
        quantity: 1,
      },
    ],
    mode: "payment",
    success_url: `${process.env.BASE_URL}/pagamento/sucesso?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.BASE_URL}/curso/${courseId}`,
    metadata: {
      courseId: courseId.toString(),
      userId: userId.toString(),
    },
  });
  
  return session;
}

export async function handleWebhook(body: Buffer, signature: string) {
  const event = stripe.webhooks.constructEvent(
    body,
    signature,
    process.env.STRIPE_WEBHOOK_SECRET!
  );
  
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    
    // Liberar curso para o usuário
    const courseId = parseInt(session.metadata!.courseId);
    const userId = parseInt(session.metadata!.userId);
    
    // Criar matrícula
    const { createEnrollment } = await import("./db");
    await createEnrollment({
      userId,
      courseId,
      status: "active",
    });
    
    // Registrar pagamento
    const { createPayment } = await import("./db");
    await createPayment({
      userId,
      courseId,
      amount: session.amount_total!,
      currency: session.currency!,
      status: "completed",
      paymentMethod: "stripe",
      transactionId: session.id,
    });
  }
  
  return { received: true };
}
```

### 3.3 Adicionar Rotas de Pagamento

No `server/routers.ts`:

```typescript
payments: router({
  createCheckout: protectedProcedure
    .input(z.object({ courseId: z.number() }))
    .mutation(async ({ input, ctx }) => {
      const { getCourseById } = await import("./db");
      const course = await getCourseById(input.courseId);
      
      if (!course) throw new Error("Curso não encontrado");
      
      const { createCheckoutSession } = await import("./payment");
      const session = await createCheckoutSession(
        course.id,
        course.title,
        course.price,
        ctx.user.id
      );
      
      return { url: session.url };
    }),
}),
```

### 3.4 Criar Webhook Endpoint

No `server/_core/index.ts`:

```typescript
import { handleWebhook } from "../payment";

app.post(
  "/api/webhook/stripe",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    const signature = req.headers["stripe-signature"] as string;
    
    try {
      await handleWebhook(req.body, signature);
      res.json({ received: true });
    } catch (error) {
      console.error("Webhook error:", error);
      res.status(400).send(`Webhook Error: ${error.message}`);
    }
  }
);
```

### 3.5 Adicionar Botão de Compra

No `client/src/pages/CursoDetalhes.tsx`:

```typescript
const createCheckout = trpc.payments.createCheckout.useMutation({
  onSuccess: (data) => {
    window.location.href = data.url;
  },
});

// No botão:
<Button
  onClick={() => createCheckout.mutate({ courseId: course.id })}
  disabled={createCheckout.isPending}
>
  {createCheckout.isPending ? "Processando..." : "Comprar Curso"}
</Button>
```

---

## Parte 4: Funções Adicionais no Banco

Adicionar no `server/db.ts`:

```typescript
// ===== PAYMENTS =====
export async function createPayment(payment: InsertPayment) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(payments).values(payment);
}

export async function getPaymentsByUser(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(payments).where(eq(payments.userId, userId));
}

// ===== LESSON PROGRESS =====
export async function updateLessonProgress(
  userId: number,
  lessonId: number,
  watchedDuration: number,
  completed: boolean
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const existing = await db
    .select()
    .from(lessonProgress)
    .where(
      and(
        eq(lessonProgress.userId, userId),
        eq(lessonProgress.lessonId, lessonId)
      )
    )
    .limit(1);
  
  if (existing.length > 0) {
    return await db
      .update(lessonProgress)
      .set({
        watchedDuration,
        completed,
        lastWatchedAt: new Date(),
      })
      .where(eq(lessonProgress.id, existing[0].id));
  } else {
    return await db.insert(lessonProgress).values({
      userId,
      lessonId,
      watchedDuration,
      completed,
      lastWatchedAt: new Date(),
    });
  }
}
```

---

## Resumo de Implementação

### Ordem Recomendada:

1. ✅ **Banco de Dados** - Já criado
2. **Upload de Vídeos** (2-3 dias)
   - Instalar dependências
   - Criar funções de banco
   - Criar rotas da API
   - Criar página admin de aulas
   - Implementar endpoint de upload

3. **Player Protegido** (1-2 dias)
   - Criar componente VideoPlayer
   - Criar página "Meus Cursos"
   - Implementar controle de acesso
   - Adicionar tracking de progresso

4. **Sistema de Pagamentos** (2-3 dias)
   - Configurar Stripe
   - Criar serviço de pagamento
   - Adicionar rotas da API
   - Implementar webhook
   - Adicionar botão de compra

5. **Testes e Ajustes** (1 dia)
   - Testar fluxo completo
   - Corrigir bugs
   - Otimizar performance

### Total Estimado: 6-9 dias de desenvolvimento

---

## Recursos Úteis

- [Stripe Documentation](https://stripe.com/docs)
- [AWS S3 SDK](https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-s3/)
- [tRPC Documentation](https://trpc.io/docs)
- [Drizzle ORM](https://orm.drizzle.team)

---

**Desenvolvido com ❤️ para M Projetos**
