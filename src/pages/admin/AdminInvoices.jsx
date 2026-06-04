import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import AdminLayout from '@/components/admin/AdminLayout';
import InvoiceTable from '@/components/admin/InvoiceTable';
import InvoiceModal from '@/components/admin/InvoiceModal';
import { Button } from '@/components/ui/button';
import { Plus, Loader2 } from 'lucide-react';

export default function AdminInvoices() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await base44.entities.Invoice.list('-issueDate', 100);
        setInvoices(data || []);
      } catch (e) {
        console.error('Error loading invoices:', e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleCreateInvoice = async (invoiceData) => {
    try {
      const newInvoice = await base44.entities.Invoice.create(invoiceData);
      setInvoices([newInvoice, ...invoices]);
      setShowForm(false);
    } catch (e) {
      console.error('Error creating invoice:', e);
    }
  };

  const handleUpdateInvoice = async (id, updates) => {
    try {
      await base44.entities.Invoice.update(id, updates);
      setInvoices(invoices.map(i => i.id === id ? { ...i, ...updates } : i));
      setSelectedInvoice(null);
    } catch (e) {
      console.error('Error updating invoice:', e);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-96">
          <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight mb-2">Invoices</h1>
            <p className="text-[#94A3B8]">Create and track invoices for projects.</p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="bg-cyan-500 text-[#050A14] hover:bg-cyan-400"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Invoice
          </Button>
        </div>

        <InvoiceTable invoices={invoices} onSelectInvoice={setSelectedInvoice} />
      </div>

      {(showForm || selectedInvoice) && (
        <InvoiceModal
          invoice={selectedInvoice}
          onClose={() => {
            setShowForm(false);
            setSelectedInvoice(null);
          }}
          onSave={selectedInvoice ? handleUpdateInvoice : handleCreateInvoice}
          isCreating={!selectedInvoice}
        />
      )}
    </AdminLayout>
  );
}