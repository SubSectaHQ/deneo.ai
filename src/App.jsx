import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import PWAUpdatePrompt from '@/components/ui/PWAUpdatePrompt';
import CustomCursor from '@/components/ui/CustomCursor';

// Page imports
import Home from './pages/Home';
import Systems from './pages/Systems';
import SystemDetail from './pages/SystemDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminInquiries from './pages/admin/AdminInquiries';
import AdminInvoices from './pages/admin/AdminInvoices';
import AdminClients from './pages/admin/AdminClients';
import AdminAnalytics from './pages/admin/AdminAnalytics';
import AdminProtectedRoute from './components/AdminProtectedRoute';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[#050A14]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-6 h-6 rounded-sm bg-gradient-to-br from-[#3B82F6] to-[#00D4FF] flex items-center justify-center">
            <span className="text-[10px] font-black text-white font-mono">D</span>
          </div>
          <div className="font-mono text-[10px] text-[#475569] tracking-widest animate-pulse">
            INITIALISING...
          </div>
        </div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      navigateToLogin();
      return null;
    }
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/systems" element={<Systems />} />
      <Route path="/systems/:slug" element={<SystemDetail />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route element={<AdminProtectedRoute />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/inquiries" element={<AdminInquiries />} />
        <Route path="/admin/invoices" element={<AdminInvoices />} />
        <Route path="/admin/clients" element={<AdminClients />} />
        <Route path="/admin/analytics" element={<AdminAnalytics />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <AuthenticatedApp />
        </Router>
        <Toaster />
        <PWAUpdatePrompt />
        <CustomCursor />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App