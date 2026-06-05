import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import AdminLayout from '@/components/admin/AdminLayout';
import ClientTable from '@/components/admin/ClientTable';
import ClientModal from '@/components/admin/ClientModal';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import { Plus, Loader2 } from 'lucide-react';

export default function AdminClients() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await base44.entities.Client.list('-created_date', 100);
        setClients(data || []);
      } catch (e) {
        console.error('Error loading clients:', e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleCreateClient = async (clientData) => {
    try {
      const newClient = await base44.entities.Client.create(clientData);
      setClients([newClient, ...clients]);
      setShowForm(false);
    } catch (e) {
      console.error('Error creating client:', e);
    }
  };

  const handleUpdateClient = async (id, updates) => {
    try {
      await base44.entities.Client.update(id, updates);
      setClients(clients.map(c => c.id === id ? { ...c, ...updates } : c));
      setSelectedClient(null);
    } catch (e) {
      console.error('Error updating client:', e);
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
          title="Clients"
          description="Manage private client records, project status, and relationship context for DENEO.AI operations."
          meta={[
            { label: 'Loaded', value: clients.length },
            { label: 'Leads', value: clients.filter(c => c.status === 'lead').length },
            { label: 'Active', value: clients.filter(c => c.status === 'active').length },
          ]}
          actions={(
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="inline-flex items-center justify-center gap-2 border border-cyan-300/30 bg-cyan-300 px-4 py-3 text-sm font-black text-[#050A14] transition-colors hover:bg-cyan-200"
            >
              <Plus className="h-4 w-4" />
              Add Client
            </button>
          )}
        />

        <ClientTable clients={clients} onSelectClient={setSelectedClient} />
      </div>

      {(showForm || selectedClient) && (
        <ClientModal
          client={selectedClient}
          onClose={() => {
            setShowForm(false);
            setSelectedClient(null);
          }}
          onSave={selectedClient ? handleUpdateClient : handleCreateClient}
          isCreating={!selectedClient}
        />
      )}
    </AdminLayout>
  );
}
