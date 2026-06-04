import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import AdminLayout from '@/components/admin/AdminLayout';
import InquiryTable from '@/components/admin/InquiryTable';
import InquiryModal from '@/components/admin/InquiryModal';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

export default function AdminInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await base44.entities.Inquiry.list('-created_date', 100);
        setInquiries(data || []);
      } catch (e) {
        console.error('Error loading inquiries:', e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleUpdateInquiry = async (id, updates) => {
    try {
      await base44.entities.Inquiry.update(id, updates);
      setInquiries(inquiries.map(i => i.id === id ? { ...i, ...updates } : i));
      setSelectedInquiry(null);
    } catch (e) {
      console.error('Error updating inquiry:', e);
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
        <div>
          <h1 className="text-4xl font-black text-white tracking-tight mb-2">Project Inquiries</h1>
          <p className="text-[#94A3B8]">Manage and track incoming client inquiries.</p>
        </div>

        <InquiryTable inquiries={inquiries} onSelectInquiry={setSelectedInquiry} />
      </div>

      {selectedInquiry && (
        <InquiryModal
          inquiry={selectedInquiry}
          onClose={() => setSelectedInquiry(null)}
          onUpdate={handleUpdateInquiry}
        />
      )}
    </AdminLayout>
  );
}