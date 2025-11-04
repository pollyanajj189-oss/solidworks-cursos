import DashboardLayout from "@/components/DashboardLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { Building2, Calendar, Mail, Phone, Target, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type MentorshipStatus = "new" | "contacted" | "scheduled" | "in_progress" | "completed" | "cancelled";

const statusLabels: Record<MentorshipStatus, string> = {
  new: "Nova",
  contacted: "Contatado",
  scheduled: "Agendado",
  in_progress: "Em Andamento",
  completed: "Concluído",
  cancelled: "Cancelado"
};

const statusVariants: Record<MentorshipStatus, "default" | "secondary" | "destructive" | "outline"> = {
  new: "default",
  contacted: "secondary",
  scheduled: "outline",
  in_progress: "outline",
  completed: "outline",
  cancelled: "destructive"
};

export default function AdminMentorias() {
  const utils = trpc.useUtils();
  const { data: mentorships = [], isLoading } = trpc.admin.mentorships.listAll.useQuery();
  const [selectedMentorship, setSelectedMentorship] = useState<any>(null);
  const [notes, setNotes] = useState("");
  const [newStatus, setNewStatus] = useState<MentorshipStatus>("new");

  const updateStatus = trpc.admin.mentorships.updateStatus.useMutation({
    onSuccess: () => {
      toast.success("Status atualizado!");
      utils.admin.mentorships.listAll.invalidate();
    },
    onError: () => {
      toast.error("Erro ao atualizar status");
    }
  });

  const updateMentorship = trpc.admin.mentorships.update.useMutation({
    onSuccess: () => {
      toast.success("Mentoria atualizada!");
      utils.admin.mentorships.listAll.invalidate();
      setSelectedMentorship(null);
    },
    onError: () => {
      toast.error("Erro ao atualizar mentoria");
    }
  });

  const deleteMentorship = trpc.admin.mentorships.delete.useMutation({
    onSuccess: () => {
      toast.success("Mentoria excluída!");
      utils.admin.mentorships.listAll.invalidate();
    },
    onError: () => {
      toast.error("Erro ao excluir mentoria");
    }
  });

  const handleStatusChange = (id: number, status: MentorshipStatus) => {
    updateStatus.mutate({ id, status });
  };

  const handleUpdate = () => {
    if (!selectedMentorship) return;
    updateMentorship.mutate({
      id: selectedMentorship.id,
      updates: {
        notes,
        status: newStatus
      }
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("Tem certeza que deseja excluir esta solicitação de mentoria?")) {
      deleteMentorship.mutate(id);
    }
  };

  const openEditDialog = (mentorship: any) => {
    setSelectedMentorship(mentorship);
    setNotes(mentorship.notes || "");
    setNewStatus(mentorship.status);
  };

  const groupedMentorships = {
    new: mentorships.filter(m => m.status === "new"),
    contacted: mentorships.filter(m => m.status === "contacted"),
    scheduled: mentorships.filter(m => m.status === "scheduled"),
    in_progress: mentorships.filter(m => m.status === "in_progress"),
    completed: mentorships.filter(m => m.status === "completed"),
    cancelled: mentorships.filter(m => m.status === "cancelled")
  };

  const MentorshipCard = ({ mentorship }: { mentorship: any }) => (
    <Card key={mentorship.id}>
      <CardContent className="pt-6">
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <p className="font-semibold text-lg">{mentorship.name}</p>
                <Badge variant={statusVariants[mentorship.status as MentorshipStatus]}>
                  {statusLabels[mentorship.status as MentorshipStatus]}
                </Badge>
              </div>
              <div className="flex flex-col gap-1 text-sm text-muted-foreground mb-3">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <a href={`mailto:${mentorship.email}`} className="hover:text-primary">
                    {mentorship.email}
                  </a>
                </div>
                {mentorship.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <a href={`tel:${mentorship.phone}`} className="hover:text-primary">
                      {mentorship.phone}
                    </a>
                  </div>
                )}
                {mentorship.company && (
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    <span>{mentorship.company}</span>
                    {mentorship.companySize && <span>({mentorship.companySize} funcionários)</span>}
                  </div>
                )}
                {mentorship.position && (
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4" />
                    <span>{mentorship.position}</span>
                  </div>
                )}
                {mentorship.preferredSchedule && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>Horário preferido: {mentorship.preferredSchedule}</span>
                  </div>
                )}
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              {new Date(mentorship.createdAt).toLocaleDateString('pt-BR', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
          </div>

          <div>
            <p className="font-medium text-sm mb-1">Desafios:</p>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">
              {mentorship.challenges}
            </p>
          </div>

          <div>
            <p className="font-medium text-sm mb-1">Objetivos:</p>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">
              {mentorship.objectives}
            </p>
          </div>

          {mentorship.notes && (
            <div className="bg-muted/50 p-3 rounded-md">
              <p className="font-medium text-sm mb-1">Notas Internas:</p>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                {mentorship.notes}
              </p>
            </div>
          )}

          <div className="flex gap-2 pt-2 border-t">
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => openEditDialog(mentorship)}
                >
                  Editar
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Editar Mentoria</DialogTitle>
                  <DialogDescription>
                    Atualize o status e adicione notas internas
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Status</label>
                    <Select value={newStatus} onValueChange={(value) => setNewStatus(value as MentorshipStatus)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new">Nova</SelectItem>
                        <SelectItem value="contacted">Contatado</SelectItem>
                        <SelectItem value="scheduled">Agendado</SelectItem>
                        <SelectItem value="in_progress">Em Andamento</SelectItem>
                        <SelectItem value="completed">Concluído</SelectItem>
                        <SelectItem value="cancelled">Cancelado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Notas Internas</label>
                    <Textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Adicione observações sobre esta mentoria..."
                      rows={4}
                    />
                  </div>
                  <Button onClick={handleUpdate} disabled={updateMentorship.isPending} className="w-full">
                    Salvar Alterações
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <Button
              size="sm"
              variant="ghost"
              asChild
            >
              <a href={`mailto:${mentorship.email}?subject=Mentoria Empresarial - ${mentorship.company || mentorship.name}`}>
                Enviar Email
              </a>
            </Button>

            <Button
              size="sm"
              variant="ghost"
              className="text-destructive hover:text-destructive"
              onClick={() => handleDelete(mentorship.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Gerenciar Mentorias</h1>
          <p className="text-muted-foreground mt-2">
            Visualize e gerencie solicitações de mentoria empresarial
          </p>
        </div>

        {/* Estatísticas */}
        <div className="grid gap-4 md:grid-cols-4 lg:grid-cols-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Novas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{groupedMentorships.new.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Contatados</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{groupedMentorships.contacted.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Agendados</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{groupedMentorships.scheduled.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Em Andamento</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{groupedMentorships.in_progress.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Concluídos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{groupedMentorships.completed.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Cancelados</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{groupedMentorships.cancelled.length}</div>
            </CardContent>
          </Card>
        </div>

        {isLoading ? (
          <Card>
            <CardContent className="py-12">
              <p className="text-center text-muted-foreground">Carregando mentorias...</p>
            </CardContent>
          </Card>
        ) : mentorships.length === 0 ? (
          <Card>
            <CardContent className="py-12">
              <p className="text-center text-muted-foreground">
                Nenhuma solicitação de mentoria recebida ainda
              </p>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Novas Solicitações */}
            {groupedMentorships.new.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Novas Solicitações</h2>
                {groupedMentorships.new.map(mentorship => (
                  <MentorshipCard key={mentorship.id} mentorship={mentorship} />
                ))}
              </div>
            )}

            {/* Contatados */}
            {groupedMentorships.contacted.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Contatados</h2>
                {groupedMentorships.contacted.map(mentorship => (
                  <MentorshipCard key={mentorship.id} mentorship={mentorship} />
                ))}
              </div>
            )}

            {/* Agendados */}
            {groupedMentorships.scheduled.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Agendados</h2>
                {groupedMentorships.scheduled.map(mentorship => (
                  <MentorshipCard key={mentorship.id} mentorship={mentorship} />
                ))}
              </div>
            )}

            {/* Em Andamento */}
            {groupedMentorships.in_progress.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Em Andamento</h2>
                {groupedMentorships.in_progress.map(mentorship => (
                  <MentorshipCard key={mentorship.id} mentorship={mentorship} />
                ))}
              </div>
            )}

            {/* Concluídos */}
            {groupedMentorships.completed.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Concluídos</h2>
                {groupedMentorships.completed.map(mentorship => (
                  <MentorshipCard key={mentorship.id} mentorship={mentorship} />
                ))}
              </div>
            )}

            {/* Cancelados */}
            {groupedMentorships.cancelled.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Cancelados</h2>
                {groupedMentorships.cancelled.map(mentorship => (
                  <MentorshipCard key={mentorship.id} mentorship={mentorship} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
