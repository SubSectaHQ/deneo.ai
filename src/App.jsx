import { Suspense, lazy, useEffect } from 'react';
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import PWAUpdatePrompt from '@/components/ui/PWAUpdatePrompt';
import RouteFallback from '@/components/ui/RouteFallback';

// Public pages are eager: they are the site, and the first paint should not wait
// on a second round trip.
import { services } from './lib/services';
import Service from './pages/Service';
import Home from './pages/Home';
import Systems from './pages/Systems';
import SystemDetail from './pages/SystemDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import Industry from './pages/Industry';
import Privacy from './pages/Privacy';

// The gated back office is a different application that happens to share a
// domain. No public visitor should download it.
const Desk = lazy(() => import('./desk/Desk.jsx'));
const Client = lazy(() => import('./desk/Client.jsx'));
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
 * Note on auth: the public routes carry no auth provider at all.
 *
 * Two problems came from wrapping the whole app in one. First, it gated first
 * paint on an app-level probe that cannot succeed outside the Base44 runtime, so
 * every visitor watched a loader until a request failed. Second — and less
 * obvious — importing the provider pulled the Base44 SDK into the entry chunk,
 * and merely constructing that client starts a telemetry batch that POSTs to
 * /api/apps/null/analytics/track/batch. A 404 per visitor for a service this
 * deployment does not use.
 *
 * Nothing public consumes auth state, and AdminProtectedRoute does its own check,
 * so the SDK now only reaches the browser inside the lazily-loaded admin chunks.
 */
function App({ Router = BrowserRouter, url = undefined }) {
  return (
      <QueryClientProvider client={queryClientInstance}>
        <Router location={url}>
          <ScrollReset />
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              {services.map(service => <Route key={service.path} path={service.path} element={<Service service={service}/>}/>)}
              <Route path="/" element={<Home />} />
              <Route path="/systems" element={<Systems />} />
              <Route path="/systems/:slug" element={<SystemDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/av-hire-software" element={<Industry kind="hire"/>} />
              <Route path="/gym-management-software" element={<Industry kind="gym"/>} />
              <Route path="/privacy" element={<Privacy/>} />
              <Route path="/admin" element={<Navigate to="/admin/desk" replace />} />
              <Route path="/admin/desk" element={<Desk />} />
              <Route path="/client" element={<Client />} />
              <Route element={<AdminProtectedRoute />}>
                <Route path="/admin/legacy" element={<AdminDashboard />} />
                <Route path="/admin/inquiries" element={<AdminInquiries />} />
                <Route path="/admin/invoices" element={<AdminInvoices />} />
                <Route path="/admin/clients" element={<AdminClients />} />
                <Route path="/admin/analytics" element={<AdminAnalytics />} />
              </Route>
              <Route path="*" element={<PageNotFound />} />
            </Routes>
          </Suspense>
        </Router>
        {/* No <Toaster />. Its only caller was the unrouted Register page, so on
            every public route it mounted an empty `fixed top-0 w-full` viewport
            that overhung the right edge by the scrollbar width — the phantom
            overflow the responsive sweep kept reporting at 390px. */}
        <PWAUpdatePrompt />
      </QueryClientProvider>
  )
}

export default App
