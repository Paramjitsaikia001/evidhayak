import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import PublicHome from './features/citizen/pages/PublicHome';
import Dashboard from './features/citizen/pages/Home';
import BeginingStage01 from './features/auth/pages/01';
import Intro from './features/auth/pages/Intro';
import Login from './features/auth/pages/Login';
import Connect from './features/citizen/pages/Connect';
import Development from './features/citizen/pages/Development';
import DevelopmentSectionView from './features/citizen/pages/DevelopmentSectionView';
import Esewa from './features/citizen/pages/Esewa';
import Profile from './features/profile/pages/Profile';
import ProfileEdit from './features/profile/pages/ProfileEdit';
import ProfileLanguage from './features/profile/pages/LanguageSelection';
import PersonalDetails from './features/auth/pages/Onboarding';
import Search from './features/citizen/pages/Search';
import Directory from './features/citizen/pages/Directory';
import TestTranslation from './features/citizen/pages/TestTranslation';
import Notices from './features/citizen/pages/Notices';
import AnnualReports from './features/citizen/pages/AnnualReports';
import SubmissionForm from './features/citizen/pages/SubmissionForm';
import StaffLayout from './features/staff/components/StaffLayout';
import StaffDashboard from './features/staff/pages/StaffDashboard';
import NoticesManager from './features/staff/pages/NoticesManager';
import NoticeForm from './features/staff/pages/NoticeForm';
import ItemDetail from './features/citizen/pages/ItemDetail';
import SewaKendraDetails from './features/citizen/pages/SewaKendraDetails';
import SubmissionDetails from './features/citizen/pages/SubmissionDetails';
import MlaDashboard from './features/mla/pages/MlaDashboard';
import ExecutiveDashboard from './features/executive/pages/ExecutiveDashboard';
import StaffContentManagement from './features/staff/pages/StaffContentManagement';
import TermsConditions from './features/profile/pages/TermsConditions';
import PrivacyPolicy from './features/profile/pages/PrivacyPolicy';
import BottomNav from './utils/BottomNav';
import { LanguageProvider } from './contexts/LanguageContext';
import { ToastProvider } from './contexts/ToastContext';

import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Navigate } from 'react-router-dom';


const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoadingProfile } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/language" replace />;
  }
  
  if (isLoadingProfile) {
    return <div className="min-h-screen flex items-center justify-center bg-white"><div className="w-8 h-8 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div></div>;
  }
  
  return <>{children}</>;
};

const RoleBasedRedirect = () => {
  const { user } = useAuth();
  
  if (user?.roles?.includes('MLA') || user?.roles?.includes('ADMIN')) {
    return <Navigate to="/mla-dashboard" replace />;
  } else if (user?.roles?.includes('EXECUTIVE')) {
    return <Navigate to="/executive-dashboard" replace />;
  } else {
    // Check onboarding status if needed, but for now fallback to citizen dashboard
    if (user?.status === 'ONBOARDING_PENDING' || user?.status === 'PENDING') {
      return <Navigate to="/personal-details" replace />;
    }
    return <Navigate to="/home" replace />;
  }
};

function AppContent() {
  const location = useLocation();
  const showBottomNav = !['/language', '/intro', '/login', '/personal-details', '/submissions/'].some(path => location.pathname.startsWith(path) && path !== '/submissions/' || (path === '/submissions/' && location.pathname.includes('/submissions/')));

  // Let's refine the showBottomNav logic for details pages so they don't show the bottom nav.
  const isDetailsPage = location.pathname.includes('/notice/') || 
                        location.pathname.includes('/report/') || 
                        location.pathname.includes('/scheme/') || 
                        location.pathname.includes('/service/') || 
                        location.pathname.includes('/project/') || 
                        location.pathname.includes('/kendra/') ||
                        location.pathname.includes('/submissions/') ||
                        location.pathname === '/terms' ||
                        location.pathname === '/privacy';
                        
  const isAuthPage = ['/language', '/intro', '/login', '/personal-details'].includes(location.pathname);
  
  const finalShowBottomNav = !isAuthPage && !isDetailsPage;

  return (
    <div className="min-h-screen font-sans text-brand-dark bg-white relative">
      <main className={finalShowBottomNav ? "pb-16" : ""}>
        <Routes>
          <Route path="/" element={<ProtectedRoute><RoleBasedRedirect /></ProtectedRoute>} />
          <Route path="/home" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/public" element={<PublicHome />} />
          <Route path="/language" element={<BeginingStage01 />} />
          <Route path="/intro" element={<Intro />} />
          <Route path="/login" element={<Login />} />
          <Route path="/personal-details" element={<ProtectedRoute><PersonalDetails /></ProtectedRoute>} />
          <Route path="/connect" element={<ProtectedRoute><Connect /></ProtectedRoute>} />
          <Route path="/development" element={<ProtectedRoute><Development /></ProtectedRoute>} />
          <Route path="/development/section/:sectionId" element={<ProtectedRoute><DevelopmentSectionView /></ProtectedRoute>} />
          <Route path="/development/item/:id" element={<ProtectedRoute><ItemDetail /></ProtectedRoute>} />
          <Route path="/esewa" element={<ProtectedRoute><Esewa /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/profile/edit" element={<ProtectedRoute><ProfileEdit /></ProtectedRoute>} />
          <Route path="/profile/language" element={<ProtectedRoute><ProfileLanguage /></ProtectedRoute>} />
          <Route path="/test-translation" element={<ProtectedRoute><TestTranslation /></ProtectedRoute>} />
          <Route path="/search" element={<Search />} />
          <Route path="/directory" element={<Directory />} />
          <Route path="/notices" element={<Notices />} />
          <Route path="/reports" element={<AnnualReports />} />
        
          <Route path="/submit" element={<ProtectedRoute><SubmissionForm /></ProtectedRoute>} />
    
          
          {/* Staff / Admin Routes */}
          <Route path="/staff" element={<ProtectedRoute><StaffLayout /></ProtectedRoute>}>
            <Route index element={<StaffDashboard />} />
            <Route path="notices" element={<NoticesManager />} />
            <Route path="notices/:id" element={<NoticeForm />} />
          </Route>
          <Route path="/terms" element={<TermsConditions />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          
          {/* Detail Routes */}
          <Route path="/submissions/:id" element={<ProtectedRoute><SubmissionDetails /></ProtectedRoute>} />
          <Route path="/notice/:id" element={<ItemDetail />} />
          <Route path="/report/:id" element={<ItemDetail />} />
          <Route path="/scheme/:id" element={<ItemDetail />} />
          <Route path="/service/:id" element={<ItemDetail />} />
          <Route path="/project/:id" element={<ItemDetail />} />
          <Route path="/kendra/:id" element={<SewaKendraDetails />} />
          
          {/* MLA, Executive, Staff Routes */}
          <Route path="/mla-dashboard" element={<MlaDashboard />} />
          <Route path="/executive-dashboard" element={<ExecutiveDashboard />} />
          <Route path="/staff/:category" element={<StaffContentManagement />} />
        </Routes>
      </main>
      {showBottomNav && <BottomNav />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <ToastProvider>
          <Router>
            <AppContent />
          </Router>
        </ToastProvider>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;
