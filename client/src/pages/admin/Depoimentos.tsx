import DashboardLayout from "@/components/DashboardLayout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Check, Star, Trash2, X } from "lucide-react";
import { toast } from "sonner";

export default function AdminDepoimentos() {
  const utils = trpc.useUtils();
  const { data: testimonials = [], isLoading } = trpc.admin.testimonials.listAll.useQuery();

  const approveTestimonial = trpc.admin.testimonials.approve.useMutation({
    onSuccess: () => {
      toast.success("Depoimento aprovado!");
      utils.admin.testimonials.listAll.invalidate();
    },
    onError: () => {
      toast.error("Erro ao aprovar depoimento");
    }
  });

  const deleteTestimonial = trpc.admin.testimonials.delete.useMutation({
    onSuccess: () => {
      toast.success("Depoimento excluído!");
      utils.admin.testimonials.listAll.invalidate();
    },
    onError: () => {
      toast.error("Erro ao excluir depoimento");
    }
  });

  const handleApprove = (id: number) => {
    approveTestimonial.mutate(id);
  };

  const handleDelete = (id: number, name: string) => {
    if (confirm(`Tem certeza que deseja excluir o depoimento de "${name}"?`)) {
      deleteTestimonial.mutate(id);
    }
  };

  const pendingTestimonials = testimonials.filter(t => t.isApproved === 0);
  const approvedTestimonials = testimonials.filter(t => t.isApproved === 1);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Gerenciar Depoimentos</h1>
          <p className="text-muted-foreground mt-2">
            Aprove ou exclua depoimentos de alunos
          </p>
        </div>

        {/* Depoimentos Pendentes */}
        <Card>
          <CardHeader>
            <CardTitle>Depoimentos Pendentes</CardTitle>
            <CardDescription>
              {pendingTestimonials.length} depoimento(s) aguardando aprovação
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p className="text-center py-8 text-muted-foreground">Carregando...</p>
            ) : pendingTestimonials.length === 0 ? (
              <p className="text-center py-8 text-muted-foreground">
                Nenhum depoimento pendente
              </p>
            ) : (
              <div className="space-y-4">
                {pendingTestimonials.map((testimonial) => (
                  <Card key={testimonial.id} className="border-orange-500/20">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={testimonial.avatarUrl || ""} />
                          <AvatarFallback>
                            {testimonial.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <p className="font-semibold">{testimonial.name}</p>
                              <p className="text-sm text-muted-foreground">
                                {testimonial.role} {testimonial.company && `- ${testimonial.company}`}
                              </p>
                            </div>
                            <Badge variant="secondary">Pendente</Badge>
                          </div>
                          <div className="flex gap-1 mb-2">
                            {Array.from({ length: testimonial.rating }).map((_, i) => (
                              <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                            ))}
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            "{testimonial.content}"
                          </p>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => handleApprove(testimonial.id)}
                              disabled={approveTestimonial.isPending}
                            >
                              <Check className="h-4 w-4 mr-1" />
                              Aprovar
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDelete(testimonial.id, testimonial.name)}
                              disabled={deleteTestimonial.isPending}
                            >
                              <X className="h-4 w-4 mr-1" />
                              Rejeitar
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Depoimentos Aprovados */}
        <Card>
          <CardHeader>
            <CardTitle>Depoimentos Aprovados</CardTitle>
            <CardDescription>
              {approvedTestimonials.length} depoimento(s) publicado(s) no site
            </CardDescription>
          </CardHeader>
          <CardContent>
            {approvedTestimonials.length === 0 ? (
              <p className="text-center py-8 text-muted-foreground">
                Nenhum depoimento aprovado ainda
              </p>
            ) : (
              <div className="space-y-4">
                {approvedTestimonials.map((testimonial) => (
                  <Card key={testimonial.id}>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={testimonial.avatarUrl || ""} />
                          <AvatarFallback>
                            {testimonial.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <p className="font-semibold">{testimonial.name}</p>
                              <p className="text-sm text-muted-foreground">
                                {testimonial.role} {testimonial.company && `- ${testimonial.company}`}
                              </p>
                            </div>
                            <Badge>Aprovado</Badge>
                          </div>
                          <div className="flex gap-1 mb-2">
                            {Array.from({ length: testimonial.rating }).map((_, i) => (
                              <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                            ))}
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            "{testimonial.content}"
                          </p>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDelete(testimonial.id, testimonial.name)}
                            disabled={deleteTestimonial.isPending}
                          >
                            <Trash2 className="h-4 w-4 mr-1" />
                            Excluir
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
