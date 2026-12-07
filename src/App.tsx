/**
 * AdmitAI demo — app entry.
 * Routes live here; every page renders inside <Layout> (sidebar + demo
 * banner). State is provided by <StoreProvider> (localStorage-backed).
 */
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { StoreProvider } from './lib/store';
import Dashboard from './pages/Dashboard';
import Pipeline from './pages/Pipeline';
import Inbox from './pages/Inbox';
import LeadDetail from './pages/LeadDetail';
import Demos from './pages/Demos';
import Sequences from './pages/Sequences';
import Knowledge from './pages/Knowledge';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Actions from './pages/Actions';
import Campaigns from './pages/Campaigns';
import Studio from './pages/Studio';
import Retention from './pages/Retention';
import Advisor from './pages/Advisor';

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/pipeline" element={<Pipeline />} />
            <Route path="/inbox" element={<Inbox />} />
            <Route path="/leads/:id" element={<LeadDetail />} />
            <Route path="/demos" element={<Demos />} />
            <Route path="/sequences" element={<Sequences />} />
            <Route path="/knowledge" element={<Knowledge />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/actions" element={<Actions />} />
            <Route path="/campaigns" element={<Campaigns />} />
            <Route path="/studio" element={<Studio />} />
            <Route path="/retention" element={<Retention />} />
            <Route path="/advisor" element={<Advisor />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  );
}
