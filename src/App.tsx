import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/Auth/Login';
import SignUp from './components/Auth/SignUp';
import Layout from './components/Layout/Layout';
import Dashboard from './components/Dashboard/Dashboard';
import MinistryTime from './components/MinistryTime/MinistryTime';
import ReturnVisits from './components/ReturnVisits/ReturnVisits';
import BibleStudies from './components/BibleStudies/BibleStudies';
import MonthlyReport from './components/MonthlyReport/MonthlyReport';
import Reminders from './components/Reminders/Reminders';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600 text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  return user ? <>{children}</> : <Navigate to="/login" replace />;
}

function AuthPage() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600 text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  if (user) {
    return <Navigate to="/" replace />;
  }

  return <Login />;
}

function SignUpPage() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600 text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  if (user) {
    return <Navigate to="/" replace />;
  }

  return <SignUp />;
}

function DashboardPage() {
  return (
    <Layout>
      <Dashboard />
    </Layout>
  );
}

function MinistryTimePage() {
  return (
    <Layout>
      <MinistryTime />
    </Layout>
  );
}

function ReturnVisitsPage() {
  return (
    <Layout>
      <ReturnVisits />
    </Layout>
  );
}

function BibleStudiesPage() {
  return (
    <Layout>
      <BibleStudies />
    </Layout>
  );
}

function MonthlyReportPage() {
  return (
    <Layout>
      <MonthlyReport />
    </Layout>
  );
}

function RemindersPage() {
  return (
    <Layout>
      <Reminders />
    </Layout>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<AuthPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ministry-time"
            element={
              <ProtectedRoute>
                <MinistryTimePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/return-visits"
            element={
              <ProtectedRoute>
                <ReturnVisitsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/bible-studies"
            element={
              <ProtectedRoute>
                <BibleStudiesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/monthly-report"
            element={
              <ProtectedRoute>
                <MonthlyReportPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/reminders"
            element={
              <ProtectedRoute>
                <RemindersPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
