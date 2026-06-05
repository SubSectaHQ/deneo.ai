import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import AdminLayout from '@/components/admin/AdminLayout';
import AnalyticsCharts from '@/components/admin/AnalyticsCharts';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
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

  const safeAnalytics = analytics || [];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <AdminPageHeader
          title="Analytics"
          description="Inspect public website events captured through the safe analytics tracker."
          meta={[
            { label: 'Events', value: safeAnalytics.length },
            { label: 'Types', value: new Set(safeAnalytics.map(event => event.eventType)).size },
            { label: 'Pages', value: new Set(safeAnalytics.map(event => event.page)).size },
          ]}
        />

        <AnalyticsCharts events={safeAnalytics} />
      </div>
    </AdminLayout>
  );
}
