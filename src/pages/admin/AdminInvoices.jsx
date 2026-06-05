import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import AdminLayout from '@/components/admin/AdminLayout';
import InvoiceTable from '@/components/admin/InvoiceTable';
import InvoiceModal from '@/components/admin/InvoiceModal';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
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
        <AdminPageHeader
          title="Invoices"
          description="Create, review, and update project billing records without mixing public portfolio content into private ops."
          meta={[
            { label: 'Loaded', value: invoices.length },
            { label: 'Pending', value: invoices.filter(i => i.status === 'sent' || i.status === 'draft').length },
            { label: 'Paid', value: invoices.filter(i => i.status === 'paid').length },
          ]}
          actions={(
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="inline-flex items-center justify-center gap-2 border border-cyan-300/30 bg-cyan-300 px-4 py-3 text-sm font-black text-[#050A14] transition-colors hover:bg-cyan-200"
            >
              <Plus className="h-4 w-4" />
              New Invoice
            </button>
          )}
        />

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
