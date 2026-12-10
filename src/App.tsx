import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SwarmProvider } from './context/SwarmContext';
import { LayoutShell } from './components/LayoutShell';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { EmergencyIntelligencePage } from './pages/EmergencyIntelligencePage';
import { LiveOperationsMapPage } from './pages/LiveOperationsMapPage';
import { SupplyChainPage } from './pages/SupplyChainPage';
import { FleetManagementPage } from './pages/FleetManagementPage';
import { AgentNetworkPage } from './pages/AgentNetworkPage';
import { DeliveryManagementPage } from './pages/DeliveryManagementPage';
import { AssistantPage } from './pages/AssistantPage';
import { AnalyticsWhatIfPage } from './pages/AnalyticsWhatIfPage';

export function App() {
  return (
    <SwarmProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<LayoutShell />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/emergencies" element={<EmergencyIntelligencePage />} />
            <Route path="/map" element={<LiveOperationsMapPage />} />
            <Route path="/supplies" element={<SupplyChainPage />} />
            <Route path="/fleet" element={<FleetManagementPage />} />
            <Route path="/agents" element={<AgentNetworkPage />} />
            <Route path="/deliveries" element={<DeliveryManagementPage />} />
            <Route path="/assistant" element={<AssistantPage />} />
            <Route path="/analytics" element={<AnalyticsWhatIfPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SwarmProvider>
  );
}

export default App;
