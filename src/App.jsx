import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoadingSpinner from './components/LoadingSpinner';

// Lazy loading existing institutional pages
const LandingPage = lazy(() => import('./pages/LandingPage'));
const ComplaintInputPage = lazy(() => import('./pages/ComplaintInputPage'));
const HeatmapDashboard = lazy(() => import('./pages/HeatmapDashboard'));
const CivicArchSignup = lazy(() => import('./auth/signup'));
const Login = lazy(() => import('./auth/login'));
const ProcessingPage = lazy(() => import('./pages/ProcessingPage'));

// Corrected: Path and variable match your plural filename "ResultsPage.jsx"
const ResultsPage = lazy(() => import('./pages/ResultsPage'));

export default function App() {
  return (
    <BrowserRouter>
      {/* Suspense boundary for institutional transitions and document loading */}
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          {/* Main Public Entry Point */}
          <Route path="/" element={<LandingPage />} />

          {/* Authentication Gateway */}
          <Route path="/signup" element={<CivicArchSignup />} />
          <Route path="/login" element={<Login />} />

          {/* Core Application Flow */}
          <Route path="/file-rti" element={<ComplaintInputPage />} />
          <Route path="/heatmap" element={<HeatmapDashboard />} />

          {/* Institutional Processing Lifecycle Monitor */}
          <Route path="/processing" element={<ProcessingPage />} />

          {/* Results Delivery & Document Preview */}
          <Route path="/result" element={<ResultsPage />} />

          {/* Institutional Fallback */}
          <Route path="*" element={<LandingPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}