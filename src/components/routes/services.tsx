import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/page-header";
import { services as initialServices } from "@/lib/crm-data";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [{ title: "Services — Flying Lyte CRM" }] }),
  component: ServicesPage,
});

function ServicesPage() {
  const [services, setServices] = useState(initialServices);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    desc: "",
    price: "",
    color: "bg-primary/10 text-primary",
  });

  const handleAddService = () => {
    const newService = {
      id: `S${Date.now()}`,
      ...formData,
    };
    setServices([...services, newService]);
    setFormData({ name: "", desc: "", price: "", color: "bg-primary/10 text-primary" });
    setShowForm(false);
  };

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <PageHeader
        title="Services"
        description="The full suite of services Flying Lyte offers."
        actions={
          <Button onClick={() => setShowForm(true)}>
            <Plus className="h-4 w-4 mr-1" /> Add Service
          </Button>
        }
      />

      {/* Add Service Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-md w-[400px] space-y-3">
            <h2 className="text-lg font-semibold">Add New Service</h2>
            <Input placeholder="Service Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
            <Input placeholder="Description" value={formData.desc} onChange={e => setFormData({ ...formData, desc: e.target.value })} />
            <Input placeholder="Price" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} />
            <Input placeholder="Color classes (e.g. bg-success/15 text-success)" value={formData.color} onChange={e => setFormData({ ...formData, color: e.target.value })} />
            <div className="flex gap-2 justify-end">
              <Button variant="secondary" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button onClick={handleAddService}>Save</Button>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(s => (
          <Card key={s.id} className="group hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className={`inline-flex px-2.5 h-7 items-center rounded-md text-xs font-medium ${s.color}`}>{s.name}</div>
              <p className="text-sm text-muted-foreground mt-3">{s.desc}</p>
              <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                <span className="text-sm font-semibold text-foreground">{s.price}</span>
                <button className="text-sm font-medium text-primary inline-flex items-center gap-1 opacity-70 group-hover:opacity-100 transition-opacity">
                  Details <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
