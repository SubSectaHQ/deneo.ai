import { Suspense, lazy, useEffect } from 'react';
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider } from '@/lib/AuthContext';
import PWAUpdatePrompt from '@/components/ui/PWAUpdatePrompt';
import RouteFallback from '@/components/ui/RouteFallback';

// Public pages are eager: they are the site, and the first paint should not wait
// on a second round trip.
import Home from './pages/Home';
import Systems from './pages/Systems';
import SystemDetail from './pages/SystemDetail';
import About from './pages/About';
import Contact from './pages/Contact';

// The gated back office is a different application that happens to share a
// domain. No public visitor should download it.
const AdminProtectedRoute = lazy(() => import('./components/AdminProtectedRoute'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminInquiries = lazy(() => import('./pages/admin/AdminInquiries'));
const AdminInvoices = lazy(() => import('./pages/admin/AdminInvoices'));
const AdminClients = lazy(() => import('./pages/admin/AdminClients'));
const AdminAnalytics = lazy(() => import('./pages/admin/AdminAnalytics'));

/**
 * Reset scroll on navigation. Deliberately not a page crossfade: an
 * AnimatePresence wrapper around the router delays every route change by its
 * exit duration, and on a site this fast the delay is the only thing you feel.
 */
const ScrollReset = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

/**
 * Note on auth: public routes are no longer gated on an app-level auth probe.
 * The probe cannot succeed outside the Base44 runtime, so gating first paint on
 * it meant every visitor watched a loader until a request failed. The admin
 * routes do their own check in AdminProtectedRoute, which is the only place it
 * was ever load-bearing.
 */
function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollReset />
          <Suspense fallback={<RouteFallback />}>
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
          </Suspense>
        </Router>
        <Toaster />
        <PWAUpdatePrompt />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App
