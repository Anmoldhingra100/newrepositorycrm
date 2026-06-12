import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Building2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/page-header";
import { clients as initialClients, inr } from "@/lib/crm-data";

export const Route = createFileRoute("/clients")({
  head: () => ({ meta: [{ title: "Clients — Flying Lyte CRM" }] }),
  component: ClientsPage,
});

const statusColor: Record<string, string> = {
  Active: "bg-success/15 text-success",
  Onboarding: "bg-chart-2/15 text-chart-2",
  Paused: "bg-warning/15 text-warning",
};

function ClientsPage() {
  const [clients, setClients] = useState(initialClients);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    status: "Active",
    services: [] as string[],
    mrr: 0,
    since: "",
  });

  const handleAddClient = () => {
    const newClient = {
      id: `C${Date.now()}`,
      ...formData,
    };
    setClients([...clients, newClient]);
    setFormData({ name: "", contact: "", status: "Active", services: [], mrr: 0, since: "" });
    setShowForm(false);
  };

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <PageHeader
        title="Clients"
        description="Active and ongoing accounts with Flying Lyte."
        actions={
          <Button onClick={() => setShowForm(true)}>
            <Plus className="h-4 w-4 mr-1" /> Add Client
          </Button>
        }
      />

      {/* Add Client Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-md w-[400px] space-y-3">
            <h2 className="text-lg font-semibold">Add New Client</h2>
            <Input placeholder="Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
            <Input placeholder="Contact" value={formData.contact} onChange={e => setFormData({ ...formData, contact: e.target.value })} />
            <Input placeholder="Status (Active, Onboarding, Paused)" value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })} />
            <Input placeholder="Services (comma separated)" value={formData.services.join(", ")} onChange={e => setFormData({ ...formData, services: e.target.value.split(",").map(s => s.trim()) })} />
            <Input type="number" placeholder="MRR" value={formData.mrr} onChange={e => setFormData({ ...formData, mrr: Number(e.target.value) })} />
            <Input placeholder="Client since" value={formData.since} onChange={e => setFormData({ ...formData, since: e.target.value })} />
            <div className="flex gap-2 justify-end">
              <Button variant="secondary" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button onClick={handleAddClient}>Save</Button>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {clients.map(c => (
          <Card key={c.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.contact}</p>
                  </div>
                </div>
                <Badge variant="secondary" className={statusColor[c.status]}>{c.status}</Badge>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {c.services.map(s => (
                  <span key={s} className="text-xs px-2 py-0.5 rounded-md bg-muted text-muted-foreground">{s}</span>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-border flex justify-between text-sm">
                <div>
                  <p className="text-xs text-muted-foreground">MRR</p>
                  <p className="font-semibold text-foreground tabular-nums">{inr(c.mrr)}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Client since</p>
                  <p className="font-medium text-foreground">{c.since}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
