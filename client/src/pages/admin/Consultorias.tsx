import DashboardLayout from "@/components/DashboardLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { Briefcase, Building2, Calendar, DollarSign, Mail, Phone, Target, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type ConsultancyStatus = "new" | "analyzing" | "proposal_sent" | "negotiating" | "approved" | "in_progress" | "completed" | "cancelled";

const statusLabels: Record<ConsultancyStatus, string> = {
  new: "Nova",
  analyzing: "Em Análise",
  proposal_sent: "Proposta Enviada",
  negotiating: "Em Negociação",
  approved: "Aprovado",
  in_progress: "Em Andamento",
  completed: "Concluído",
  cancelled: "Cancelado"
};

const statusVariants: Record<ConsultancyStatus, "default" | "secondary" | "destructive" | "outline"> = {
  new: "default",
  analyzing: "secondary",
  proposal_sent: "outline",
  negotiating: "outline",
  approved: "outline",
  in_progress: "outline",
  completed: "outline",
  cancelled: "destructive"
};

export default function AdminConsultorias() {
  const utils = trpc.useUtils();
  const { data: consultancies = [], isLoading } = trpc.admin.consultancies.listAll.useQuery();
  const [selectedConsultancy, setSelectedConsultancy] = useState<any>(null);
  const [notes, setNotes] = useState("");
  const [newStatus, setNewStatus] = useState<ConsultancyStatus>("new");

  const updateStatus = trpc.admin.consultancies.updateStatus.useMutation({
    onSuccess: () => {
      toast.success("Status atualizado!");
      utils.admin.consultancies.listAll.invalidate();
    },
    onError: () => {
      toast.error("Erro ao atualizar status");
    }
  });

  const updateConsultancy = trpc.admin.consultancies.update.useMutation({
    onSuccess: () => {
      toast.success("Consultoria atualizada!");
      utils.admin.consultancies.listAll.invalidate();
      setSelectedConsultancy(null);
    },
    onError: () => {
      toast.error("Erro ao atualizar consultoria");
    }
  });

  const deleteConsultancy = trpc.admin.consultancies.delete.useMutation({
    onSuccess: () => {
      toast.success("Consultoria excluída!");
      utils.admin.consultancies.listAll.invalidate();
    },
    onError: () => {
      toast.error("Erro ao excluir consultoria");
    }
  });

  const handleStatusChange = (id: number, status: ConsultancyStatus) => {
    updateStatus.mutate({ id, status });
  };

  const handleUpdate = () => {
    if (!selectedConsultancy) return;
    updateConsultancy.mutate({
      id: selectedConsultancy.id,
      updates: {
        notes,
        status: newStatus
      }
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("Tem certeza que deseja excluir esta solicitação de consultoria?")) {
      deleteConsultancy.mutate(id);
    }
  };

  const openEditDialog = (consultancy: any) => {
    setSelectedConsultancy(consultancy);
    setNotes(consultancy.notes || "");
    setNewStatus(consultancy.status);
  };

  const groupedConsultancies = {
    new: consultancies.filter(c => c.status === "new"),
    analyzing: consultancies.filter(c => c.status === "analyzing"),
    proposal_sent: consultancies.filter(c => c.status === "proposal_sent"),
    negotiating: consultancies.filter(c => c.status === "negotiating"),
    approved: consultancies.filter(c => c.status === "approved"),
    in_progress: consultancies.filter(c => c.status === "in_progress"),
    completed: consultancies.filter(c => c.status === "completed"),
    cancelled: consultancies.filter(c => c.status === "cancelled")
  };

  const ConsultancyCard = ({ consultancy }: { consultancy: any }) => (
    <Card key={consultancy.id}>
      <CardContent className="pt-6">
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <p className="font-semibold text-lg">{consultancy.name}</p>
                <Badge variant={statusVariants[consultancy.status as ConsultancyStatus]}>
                  {statusLabels[consultancy.status as ConsultancyStatus]}
                </Badge>
              </div>
              <div className="flex flex-col gap-1 text-sm text-muted-foreground mb-3">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <a href={`mailto:${consultancy.email}`} className="hover:text-primary">
                    {consultancy.email}
                  </a>
                </div>
                {consultancy.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <a href={`tel:${consultancy.phone}`} className="hover:text-primary">
                      {consultancy.phone}
                    </a>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4" />
                  <span>{consultancy.company}</span>
                  {consultancy.companySize && <span>({consultancy.companySize} funcionários)</span>}
                </div>
                {consultancy.industry && (
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4" />
                    <span>Setor: {consultancy.industry}</span>
                  </div>
                )}
                {consultancy.serviceType && (
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4" />
                    <span>Tipo: {consultancy.serviceType}</span>
                  </div>
                )}
                {consultancy.timeline && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>Prazo: {consultancy.timeline}</span>
                  </div>
                )}
                {consultancy.budget && (
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4" />
                    <span>Orçamento: {consultancy.budget}</span>
                  </div>
                )}
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              {new Date(consultancy.createdAt).toLocaleDateString('pt-BR', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
          </div>

          <div>
            <p className="font-medium text-sm mb-1">Situação Atual:</p>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">
              {consultancy.currentSituation}
            </p>
          </div>

          <div>
            <p className="font-medium text-sm mb-1">Resultados Esperados:</p>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">
              {consultancy.expectedResults}
            </p>
          </div>

          {consultancy.notes && (
            <div className="bg-muted/50 p-3 rounded-md">
              <p className="font-medium text-sm mb-1">Notas Internas:</p>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                {consultancy.notes}
              </p>
            </div>
          )}

          <div className="flex gap-2 pt-2 border-t">
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => openEditDialog(consultancy)}
                >
                  Editar
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Editar Consultoria</DialogTitle>
                  <DialogDescription>
                    Atualize o status e adicione notas internas
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Status</label>
                    <Select value={newStatus} onValueChange={(value) => setNewStatus(value as ConsultancyStatus)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new">Nova</SelectItem>
                        <SelectItem value="analyzing">Em Análise</SelectItem>
                        <SelectItem value="proposal_sent">Proposta Enviada</SelectItem>
                        <SelectItem value="negotiating">Em Negociação</SelectItem>
                        <SelectItem value="approved">Aprovado</SelectItem>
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
                      placeholder="Adicione observações sobre esta consultoria..."
                      rows={4}
                    />
                  </div>
                  <Button onClick={handleUpdate} disabled={updateConsultancy.isPending} className="w-full">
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
              <a href={`mailto:${consultancy.email}?subject=Consultoria Empresarial - ${consultancy.company}`}>
                Enviar Email
              </a>
            </Button>

            <Button
              size="sm"
              variant="ghost"
              className="text-destructive hover:text-destructive"
              onClick={() => handleDelete(consultancy.id)}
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
          <h1 className="text-3xl font-bold">Gerenciar Consultorias</h1>
          <p className="text-muted-foreground mt-2">
            Visualize e gerencie solicitações de consultoria empresarial
          </p>
        </div>

        {/* Estatísticas */}
        <div className="grid gap-4 md:grid-cols-4 lg:grid-cols-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Novas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{groupedConsultancies.new.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Em Análise</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{groupedConsultancies.analyzing.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Proposta Enviada</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{groupedConsultancies.proposal_sent.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Negociando</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{groupedConsultancies.negotiating.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Aprovados</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{groupedConsultancies.approved.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Em Andamento</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{groupedConsultancies.in_progress.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Concluídos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{groupedConsultancies.completed.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Cancelados</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{groupedConsultancies.cancelled.length}</div>
            </CardContent>
          </Card>
        </div>

        {isLoading ? (
          <Card>
            <CardContent className="py-12">
              <p className="text-center text-muted-foreground">Carregando consultorias...</p>
            </CardContent>
          </Card>
        ) : consultancies.length === 0 ? (
          <Card>
            <CardContent className="py-12">
              <p className="text-center text-muted-foreground">
                Nenhuma solicitação de consultoria recebida ainda
              </p>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Novas Solicitações */}
            {groupedConsultancies.new.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Novas Solicitações</h2>
                {groupedConsultancies.new.map(consultancy => (
                  <ConsultancyCard key={consultancy.id} consultancy={consultancy} />
                ))}
              </div>
            )}

            {/* Em Análise */}
            {groupedConsultancies.analyzing.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Em Análise</h2>
                {groupedConsultancies.analyzing.map(consultancy => (
                  <ConsultancyCard key={consultancy.id} consultancy={consultancy} />
                ))}
              </div>
            )}

            {/* Proposta Enviada */}
            {groupedConsultancies.proposal_sent.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Proposta Enviada</h2>
                {groupedConsultancies.proposal_sent.map(consultancy => (
                  <ConsultancyCard key={consultancy.id} consultancy={consultancy} />
                ))}
              </div>
            )}

            {/* Em Negociação */}
            {groupedConsultancies.negotiating.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Em Negociação</h2>
                {groupedConsultancies.negotiating.map(consultancy => (
                  <ConsultancyCard key={consultancy.id} consultancy={consultancy} />
                ))}
              </div>
            )}

            {/* Aprovados */}
            {groupedConsultancies.approved.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Aprovados</h2>
                {groupedConsultancies.approved.map(consultancy => (
                  <ConsultancyCard key={consultancy.id} consultancy={consultancy} />
                ))}
              </div>
            )}

            {/* Em Andamento */}
            {groupedConsultancies.in_progress.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Em Andamento</h2>
                {groupedConsultancies.in_progress.map(consultancy => (
                  <ConsultancyCard key={consultancy.id} consultancy={consultancy} />
                ))}
              </div>
            )}

            {/* Concluídos */}
            {groupedConsultancies.completed.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Concluídos</h2>
                {groupedConsultancies.completed.map(consultancy => (
                  <ConsultancyCard key={consultancy.id} consultancy={consultancy} />
                ))}
              </div>
            )}

            {/* Cancelados */}
            {groupedConsultancies.cancelled.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Cancelados</h2>
                {groupedConsultancies.cancelled.map(consultancy => (
                  <ConsultancyCard key={consultancy.id} consultancy={consultancy} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
