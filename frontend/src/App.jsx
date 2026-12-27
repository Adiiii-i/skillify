import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnalysisProvider } from './context/AnalysisContext';
import AppShell from './components/layout/AppShell';
import LandingPage from './pages/LandingPage';
import WorkspaceLayout from './pages/WorkspaceLayout';
import ScoringView from './pages/studio/ScoringView';
import ResumeStudioView from './pages/studio/ResumeStudioView';
import RoadmapView from './pages/studio/RoadmapView';
import CoverLetterStudioView from './pages/studio/CoverLetterStudioView';
import OutreachStudioView from './pages/studio/OutreachStudioView';
import TemplatesPage from './pages/TemplatesPage';
import HistoryPage from './pages/HistoryPage';
import MethodologyPage from './pages/MethodologyPage';
import LegalPage from './pages/LegalPage';

export default function App() {
  return (
    <BrowserRouter>
      <AnalysisProvider>
        <AppShell>
          <Routes>
            <Route path="/" element={<LandingPage />} />

            <Route path="/workspace" element={<WorkspaceLayout />}>
              <Route index element={<Navigate to="/workspace/scoring" replace />} />
              <Route path="scoring" element={<ScoringView />} />
              <Route path="resume" element={<ResumeStudioView />} />
              <Route path="roadmap" element={<RoadmapView />} />
              <Route path="cover-letter" element={<CoverLetterStudioView />} />
              <Route path="outreach" element={<OutreachStudioView />} />
            </Route>

            <Route path="/templates" element={<TemplatesPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/methodology" element={<MethodologyPage />} />
            <Route path="/legal/privacy" element={<LegalPage type="privacy" />} />
            <Route path="/legal/terms" element={<LegalPage type="terms" />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppShell>
      </AnalysisProvider>
    </BrowserRouter>
  );
}
