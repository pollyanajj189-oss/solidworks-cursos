import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { BookOpen, Mail, MessageSquare, Users } from "lucide-react";

export default function AdminDashboard() {
  const { data: courses = [] } = trpc.courses.list.useQuery();
  const { data: testimonials = [] } = trpc.admin.testimonials.listAll.useQuery();
  const { data: contacts = [] } = trpc.admin.contacts.listAll.useQuery();

  const stats = [
    {
      title: "Total de Cursos",
      value: courses.length,
      description: "Cursos cadastrados",
      icon: BookOpen,
      color: "text-blue-500"
    },
    {
      title: "Depoimentos",
      value: testimonials.length,
      description: "Total de avaliações",
      icon: MessageSquare,
      color: "text-green-500"
    },
    {
      title: "Contatos",
      value: contacts.filter(c => c.status === "new").length,
      description: "Mensagens não lidas",
      icon: Mail,
      color: "text-orange-500"
    },
    {
      title: "Alunos Ativos",
      value: courses.reduce((acc, c) => acc + (c.enrollmentCount || 0), 0),
      description: "Total de matrículas",
      icon: Users,
      color: "text-purple-500"
    }
  ];

  const recentContacts = contacts.slice(0, 5);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Visão geral do sistema de cursos
          </p>
        </div>

        {/* Cards de Estatísticas */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">
                    {stat.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Cursos Populares */}
        <Card>
          <CardHeader>
            <CardTitle>Cursos Mais Populares</CardTitle>
            <CardDescription>
              Cursos com maior número de alunos matriculados
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {courses
                .sort((a, b) => (b.enrollmentCount || 0) - (a.enrollmentCount || 0))
                .slice(0, 5)
                .map((course) => (
                  <div key={course.id} className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-medium">{course.title}</p>
                      <p className="text-sm text-muted-foreground">{course.level}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{course.enrollmentCount} alunos</p>
                      <p className="text-sm text-muted-foreground">
                        {((course.rating || 0) / 10).toFixed(1)} ⭐
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        {/* Contatos Recentes */}
        <Card>
          <CardHeader>
            <CardTitle>Contatos Recentes</CardTitle>
            <CardDescription>
              Últimas mensagens recebidas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentContacts.length === 0 ? (
                <p className="text-sm text-muted-foreground">Nenhum contato recebido</p>
              ) : (
                recentContacts.map((contact) => (
                  <div key={contact.id} className="flex items-start gap-3 pb-3 border-b last:border-0">
                    <Mail className="h-4 w-4 text-muted-foreground mt-1" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium">{contact.name}</p>
                        <span className={`text-xs px-2 py-1 rounded ${
                          contact.status === "new" ? "bg-orange-500/10 text-orange-500" :
                          contact.status === "read" ? "bg-blue-500/10 text-blue-500" :
                          "bg-green-500/10 text-green-500"
                        }`}>
                          {contact.status === "new" ? "Nova" :
                           contact.status === "read" ? "Lida" : "Respondida"}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{contact.subject}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(contact.createdAt).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
