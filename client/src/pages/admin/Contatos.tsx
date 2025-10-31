import DashboardLayout from "@/components/DashboardLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Mail, Phone } from "lucide-react";
import { toast } from "sonner";

export default function AdminContatos() {
  const utils = trpc.useUtils();
  const { data: contacts = [], isLoading } = trpc.admin.contacts.listAll.useQuery();

  const updateStatus = trpc.admin.contacts.updateStatus.useMutation({
    onSuccess: () => {
      toast.success("Status atualizado!");
      utils.admin.contacts.listAll.invalidate();
    },
    onError: () => {
      toast.error("Erro ao atualizar status");
    }
  });

  const handleStatusChange = (id: number, status: "new" | "read" | "replied") => {
    updateStatus.mutate({ id, status });
  };

  const newContacts = contacts.filter(c => c.status === "new");
  const readContacts = contacts.filter(c => c.status === "read");
  const repliedContacts = contacts.filter(c => c.status === "replied");

  const ContactCard = ({ contact }: { contact: typeof contacts[0] }) => (
    <Card key={contact.id}>
      <CardContent className="pt-6">
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <p className="font-semibold text-lg">{contact.name}</p>
                <Badge variant={
                  contact.status === "new" ? "default" :
                  contact.status === "read" ? "secondary" : "outline"
                }>
                  {contact.status === "new" ? "Nova" :
                   contact.status === "read" ? "Lida" : "Respondida"}
                </Badge>
              </div>
              <div className="flex flex-col gap-1 text-sm text-muted-foreground mb-3">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <a href={`mailto:${contact.email}`} className="hover:text-primary">
                    {contact.email}
                  </a>
                </div>
                {contact.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <a href={`tel:${contact.phone}`} className="hover:text-primary">
                      {contact.phone}
                    </a>
                  </div>
                )}
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              {new Date(contact.createdAt).toLocaleDateString('pt-BR', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
          </div>

          <div>
            <p className="font-medium text-sm mb-1">Assunto:</p>
            <p className="text-sm">{contact.subject}</p>
          </div>

          <div>
            <p className="font-medium text-sm mb-1">Mensagem:</p>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">
              {contact.message}
            </p>
          </div>

          <div className="flex gap-2 pt-2 border-t">
            {contact.status === "new" && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleStatusChange(contact.id, "read")}
                disabled={updateStatus.isPending}
              >
                Marcar como Lida
              </Button>
            )}
            {(contact.status === "new" || contact.status === "read") && (
              <Button
                size="sm"
                onClick={() => handleStatusChange(contact.id, "replied")}
                disabled={updateStatus.isPending}
              >
                Marcar como Respondida
              </Button>
            )}
            <Button
              size="sm"
              variant="ghost"
              asChild
            >
              <a href={`mailto:${contact.email}?subject=Re: ${contact.subject}`}>
                Responder por Email
              </a>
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
          <h1 className="text-3xl font-bold">Gerenciar Contatos</h1>
          <p className="text-muted-foreground mt-2">
            Visualize e responda mensagens recebidas
          </p>
        </div>

        {/* Estatísticas */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Novas Mensagens</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{newContacts.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Lidas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{readContacts.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Respondidas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{repliedContacts.length}</div>
            </CardContent>
          </Card>
        </div>

        {isLoading ? (
          <Card>
            <CardContent className="py-12">
              <p className="text-center text-muted-foreground">Carregando contatos...</p>
            </CardContent>
          </Card>
        ) : contacts.length === 0 ? (
          <Card>
            <CardContent className="py-12">
              <p className="text-center text-muted-foreground">
                Nenhum contato recebido ainda
              </p>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Novas Mensagens */}
            {newContacts.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Novas Mensagens</h2>
                {newContacts.map(contact => (
                  <ContactCard key={contact.id} contact={contact} />
                ))}
              </div>
            )}

            {/* Mensagens Lidas */}
            {readContacts.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Mensagens Lidas</h2>
                {readContacts.map(contact => (
                  <ContactCard key={contact.id} contact={contact} />
                ))}
              </div>
            )}

            {/* Mensagens Respondidas */}
            {repliedContacts.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Mensagens Respondidas</h2>
                {repliedContacts.map(contact => (
                  <ContactCard key={contact.id} contact={contact} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
