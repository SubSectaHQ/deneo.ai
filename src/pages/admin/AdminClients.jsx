import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import AdminLayout from '@/components/admin/AdminLayout';
import ClientTable from '@/components/admin/ClientTable';
import ClientModal from '@/components/admin/ClientModal';
import { Button } from '@/components/ui/button';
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight mb-2">Clients</h1>
            <p className="text-[#94A3B8]">View and manage your client database.</p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="bg-cyan-500 text-[#050A14] hover:bg-cyan-400"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Client
          </Button>
        </div>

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