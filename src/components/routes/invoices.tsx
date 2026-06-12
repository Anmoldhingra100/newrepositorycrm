import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Download } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/page-header";
import { invoices as initialInvoices, inr } from "@/lib/crm-data";

export const Route = createFileRoute("/invoices")({
  head: () => ({ meta: [{ title: "Invoices — Flying Lyte CRM" }] }),
  component: InvoicesPage,
});

const statusColor: Record<string, string> = {
  Paid: "bg-success/15 text-success",
  Pending: "bg-warning/15 text-warning",
  Overdue: "bg-destructive/15 text-destructive",
};

function InvoicesPage() {
  const [invoices, setInvoices] = useState(initialInvoices);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    client: "",
    amount: 0,
    issued: "",
    due: "",
    status: "Pending",
  });

  const total = invoices.reduce((s, i) => s + i.amount, 0);
  const paid = invoices.filter(i => i.status === "Paid").reduce((s, i) => s + i.amount, 0);
  const overdue = invoices.filter(i => i.status === "Overdue").reduce((s, i) => s + i.amount, 0);

  const handleAddInvoice = () => {
    const newInvoice = {
      id: `INV${Date.now()}`,
      ...formData,
    };
    setInvoices([...invoices, newInvoice]);
    setFormData({ client: "", amount: 0, issued: "", due: "", status: "Pending" });
    setShowForm(false);
  };

  // ✅ Download handler
  const handleDownload = (invoice: any) => {
    const content = `
Invoice ID: ${invoice.id}
Client: ${invoice.client}
Amount: ${inr(invoice.amount)}
Issued: ${invoice.issued}
Due: ${invoice.due}
Status: ${invoice.status}
    `;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${invoice.id}.txt`; // you can change to .pdf if you integrate a PDF library
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <PageHeader
        title="Invoices"
        description="Billing, payments and outstanding amounts."
        actions={
          <Button onClick={() => setShowForm(true)}>
            <Plus className="h-4 w-4 mr-1" /> New Invoice
          </Button>
        }
      />

      {/* New Invoice Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-md w-[400px] space-y-3">
            <h2 className="text-lg font-semibold">Add New Invoice</h2>
            <Input placeholder="Client" value={formData.client} onChange={e => setFormData({ ...formData, client: e.target.value })} />
            <Input type="number" placeholder="Amount" value={formData.amount} onChange={e => setFormData({ ...formData, amount: Number(e.target.value) })} />
            <Input placeholder="Issued Date" value={formData.issued} onChange={e => setFormData({ ...formData, issued: e.target.value })} />
            <Input placeholder="Due Date" value={formData.due} onChange={e => setFormData({ ...formData, due: e.target.value })} />
            <Input placeholder="Status (Paid, Pending, Overdue)" value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })} />
            <div className="flex gap-2 justify-end">
              <Button variant="secondary" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button onClick={handleAddInvoice}>Save</Button>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3 mb-6">
        {[
          { label: "Total Billed", value: inr(total), tone: "text-foreground" },
          { label: "Paid", value: inr(paid), tone: "text-success" },
          { label: "Overdue", value: inr(overdue), tone: "text-destructive" },
        ].map(s => (
          <Card key={s.label}>
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className={`text-2xl font-semibold mt-1 tabular-nums ${s.tone}`}>{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="text-left font-medium px-4 py-3">Invoice</th>
                <th className="text-left font-medium px-4 py-3">Client</th>
                <th className="text-right font-medium px-4 py-3">Amount</th>
                <th className="text-left font-medium px-4 py-3">Issued</th>
                <th className="text-left font-medium px-4 py-3">Due</th>
                <th className="text-left font-medium px-4 py-3">Status</th>
                <th className="text-right font-medium px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {invoices.map(i => (
                <tr key={i.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3 font-medium text-foreground">{i.id}</td>
                  <td className="px-4 py-3 text-muted-foreground">{i.client}</td>
                  <td className="px-4 py-3 text-right tabular-nums font-medium">{inr(i.amount)}</td>
                  <td className="px-4 py-3 text-muted-foreground">{i.issued}</td>
                  <td className="px-4 py-3 text-muted-foreground">{i.due}</td>
                  <td className="px-4 py-3"><Badge variant="secondary" className={statusColor[i.status]}>{i.status}</Badge></td>
                  <td className="px-4 py-3 text-right">
                    <Button variant="ghost" size="sm" onClick={() => handleDownload(i)}>
                      <Download className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
