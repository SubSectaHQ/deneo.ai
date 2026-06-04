import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import AdminLayout from '@/components/admin/AdminLayout';
import AnalyticsCharts from '@/components/admin/AnalyticsCharts';
import { Loader2 } from 'lucide-react';

export default function AdminAnalytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await base44.entities.SiteAnalytics.list('-timestamp', 500);
        setAnalytics(data || []);
      } catch (e) {
        console.error('Error loading analytics:', e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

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
          <h1 className="text-4xl font-black text-white tracking-tight mb-2">Analytics</h1>
          <p className="text-[#94A3B8]">Track website engagement and user behavior.</p>
        </div>

        {analytics && <AnalyticsCharts events={analytics} />}
      </div>
    </AdminLayout>
  );
}