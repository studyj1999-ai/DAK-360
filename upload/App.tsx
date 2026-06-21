import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Outlet, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import FirebaseProvider from './components/FirebaseProvider';

class GlobalErrorBoundary extends React.Component<{children: React.ReactNode}, {hasError: boolean, errorMsg: string}> {
  constructor(props: {children: React.ReactNode}) {
    super(props);
    this.state = { hasError: false, errorMsg: '' };
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, errorMsg: error.message };
  }
  componentDidCatch(error: Error) {
    if (error.name === 'ChunkLoadError' || error.message.includes('Importing a module script failed') || error.message.includes('Failed to fetch dynamically imported module') || error.message.includes("'text/html' is not a valid JavaScript MIME type")) {
      const url = new URL(window.location.href);
      const retries = parseInt(url.searchParams.get('retry') || '0', 10);
      if (retries < 2) {
        url.searchParams.set('retry', (retries + 1).toString());
        url.searchParams.set('t', new Date().getTime().toString());
        window.location.href = url.toString();
        return;
      }
    }
    console.error("ErrorBoundary caught:", error);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-screen w-full flex-col items-center justify-center bg-slate-900 text-white p-8">
          <div className="flex flex-col items-center gap-4 text-center max-w-2xl">
            <h2 className="text-xl font-bold text-red-400">Application Error</h2>
            <p className="text-slate-300 font-mono text-sm bg-slate-800 p-4 rounded-md">
              {this.state.errorMsg}
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-sky-600 rounded mt-4"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

const HomePage               = lazy(() => import('./pages/HomePage'));
const JobsSearchPage         = lazy(() => import('./pages/JobsSearchPage'));
const SavedJobsPage          = lazy(() => import('./pages/SavedJobsPage'));
const ResumeUploadPage       = lazy(() => import('./pages/ResumeUploadPage'));
const AiContentStudioPage    = lazy(() => import('./pages/AiContentStudioPage'));
const CertificationsPage     = lazy(() => import('./pages/CertificationsPage'));
const FutureCareersPage      = lazy(() => import('./pages/FutureCareersPage'));
const SalaryInsightsPage     = lazy(() => import('./pages/SalaryInsightsPage'));
const SkillGapRadarPage      = lazy(() => import('./pages/SkillGapRadarPage'));
const CareerPathOraclePage   = lazy(() => import('./pages/CareerPathOraclePage'));
const MissionPlannerPage     = lazy(() => import('./pages/MissionPlannerPage'));
const PilotAiPage            = lazy(() => import('./pages/PilotAiPage'));
const AeroHirePortalPage     = lazy(() => import('./pages/AeroHirePortalPage'));
const MockInterviewCoachPage = lazy(() => import('./pages/MockInterviewCoachPage'));
const TechNetworkingPage     = lazy(() => import('./pages/TechNetworkingPage'));
const SettingsPage           = lazy(() => import('./pages/SettingsPage'));
const BooksLibraryPage       = lazy(() => import('./pages/BooksLibraryPage'));
const AerospaceCareersPage   = lazy(() => import('./pages/AerospaceCareersPage'));
const CareerAssessmentPage   = lazy(() => import('./pages/CareerAssessmentPage'));
const SubscriptionPage       = lazy(() => import('./pages/SubscriptionPage'));
const KnowledgeBasePage      = lazy(() => import('./pages/KnowledgeBasePage'));
const DakPlatformPage        = lazy(() => import('./dak-platform/pages/DakPlatformPage'));
const PilotArchitecturePage  = lazy(() => import('./pages/PilotArchitecturePage'));

const PageLoader = () => (
  <div className="flex h-[60vh] w-full items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-sky-500 border-t-transparent" />
      <p className="text-sm font-medium text-slate-500 animate-pulse">Loading systems...</p>
    </div>
  </div>
);

const LayoutWrapper = () => (
  <Layout>
    <Suspense fallback={<PageLoader />}>
      <Outlet />
    </Suspense>
  </Layout>
);

export default function App() {
  useEffect(() => {
    const saved = window.localStorage.getItem('pilot_theme');
    if (saved === 'Light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else if (saved === 'Dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.classList.toggle('dark', dark);
      document.documentElement.classList.toggle('light', !dark);
    }
  }, []);

  return (
    <GlobalErrorBoundary>
      <Router>
        <ScrollToTop />
        <FirebaseProvider>
          <Routes>
            <Route path="/" element={<Navigate to="/pilot-ai" replace />} />
            <Route path="/aerohire" element={<Navigate to="/aerohire-portal" replace />} />

            {/* Full-screen pages */}
            <Route path="/pilot-ai"        element={<Suspense fallback={<PageLoader />}><PilotAiPage /></Suspense>} />
            <Route path="/aerohire-portal" element={<Suspense fallback={<PageLoader />}><AeroHirePortalPage /></Suspense>} />
            <Route path="/settings"        element={<Suspense fallback={<PageLoader />}><SettingsPage /></Suspense>} />

            {/* Subscription */}
            <Route path="/subscription" element={<Suspense fallback={<PageLoader />}><SubscriptionPage /></Suspense>} />
            <Route path="/pricing"      element={<Suspense fallback={<PageLoader />}><SubscriptionPage /></Suspense>} />
            <Route path="/upgrade"      element={<Suspense fallback={<PageLoader />}><SubscriptionPage /></Suspense>} />

            {/* Layout pages */}
            <Route element={<LayoutWrapper />}>
              <Route path="/jobs"              element={<JobsSearchPage />} />
              <Route path="/saved-jobs"        element={<SavedJobsPage />} />
              <Route path="/resume-upload"     element={<Suspense fallback={<PageLoader />}><ResumeUploadPage /></Suspense>} />
              <Route path="/content-studio"    element={<AiContentStudioPage />} />
              <Route path="/certifications"    element={<CertificationsPage />} />
              <Route path="/future-careers"    element={<FutureCareersPage />} />
              <Route path="/salary-insights"   element={<SalaryInsightsPage />} />
              <Route path="/skill-gap"         element={<SkillGapRadarPage />} />
              <Route path="/career-path"       element={<CareerPathOraclePage />} />
              <Route path="/mission-planner"   element={<MissionPlannerPage />} />
              <Route path="/mock-interview"    element={<MockInterviewCoachPage />} />
              <Route path="/networking"        element={<TechNetworkingPage />} />
              <Route path="/books"             element={<BooksLibraryPage />} />
              <Route path="/aerospace-careers" element={<AerospaceCareersPage />} />
              <Route path="/assessment"        element={<CareerAssessmentPage />} />
              <Route path="/learning-hub"      element={<CertificationsPage />} />
              <Route path="/knowledge-base"    element={<KnowledgeBasePage />} />
              <Route path="/dak-platform"      element={<DakPlatformPage />} />
              <Route path="/architecture"      element={<Suspense fallback={<PageLoader />}><PilotArchitecturePage /></Suspense>} />
              <Route path="*"                  element={<Navigate to="/pilot-ai" replace />} />
            </Route>
          </Routes>
        </FirebaseProvider>
      </Router>
    </GlobalErrorBoundary>
  );
}
