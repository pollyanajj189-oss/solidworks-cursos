import DashboardLayout from "@/components/DashboardLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { trpc } from "@/lib/trpc";
import { Edit, Eye, EyeOff, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminCursos() {
  const utils = trpc.useUtils();
  const { data: courses = [], isLoading } = trpc.admin.courses.list.useQuery();

  const toggleActive = trpc.admin.courses.update.useMutation({
    onSuccess: () => {
      toast.success("Status do curso atualizado!");
      utils.admin.courses.list.invalidate();
    },
    onError: () => {
      toast.error("Erro ao atualizar curso");
    }
  });

  const deleteCourse = trpc.admin.courses.delete.useMutation({
    onSuccess: () => {
      toast.success("Curso excluído com sucesso!");
      utils.admin.courses.list.invalidate();
    },
    onError: () => {
      toast.error("Erro ao excluir curso");
    }
  });

  const handleToggleActive = (id: number, currentStatus: number) => {
    toggleActive.mutate({
      id,
      updates: { isActive: currentStatus === 1 ? 0 : 1 }
    });
  };

  const handleDelete = (id: number, title: string) => {
    if (confirm(`Tem certeza que deseja excluir o curso "${title}"?`)) {
      deleteCourse.mutate(id);
    }
  };

  const formatPrice = (priceInCents: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(priceInCents / 100);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Gerenciar Cursos</h1>
            <p className="text-muted-foreground mt-2">
              Visualize e gerencie todos os cursos cadastrados
            </p>
          </div>
          <Button onClick={() => toast.info("Funcionalidade de criar curso em desenvolvimento")}>
            Novo Curso
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Lista de Cursos</CardTitle>
            <CardDescription>
              Total de {courses.length} cursos cadastrados
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p className="text-center py-8 text-muted-foreground">Carregando...</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Título</TableHead>
                    <TableHead>Nível</TableHead>
                    <TableHead>Preço</TableHead>
                    <TableHead>Alunos</TableHead>
                    <TableHead>Avaliação</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {courses.map((course) => (
                    <TableRow key={course.id}>
                      <TableCell className="font-medium">{course.title}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{course.level}</Badge>
                      </TableCell>
                      <TableCell>{formatPrice(course.price)}</TableCell>
                      <TableCell>{course.enrollmentCount}</TableCell>
                      <TableCell>{((course.rating || 0) / 10).toFixed(1)} ⭐</TableCell>
                      <TableCell>
                        <Badge variant={course.isActive === 1 ? "default" : "secondary"}>
                          {course.isActive === 1 ? "Ativo" : "Inativo"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleToggleActive(course.id, course.isActive || 0)}
                            title={course.isActive === 1 ? "Desativar" : "Ativar"}
                          >
                            {course.isActive === 1 ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => toast.info("Funcionalidade de editar em desenvolvimento")}
                            title="Editar"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(course.id, course.title)}
                            title="Excluir"
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
