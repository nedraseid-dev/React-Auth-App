import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Welcome from './pages/Welcome';
import AuthCallback from './pages/AuthCallback';

function PrivateRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  return isAuthenticated ? children : <Navigate to="/login" />;
}

function AppRoutes() {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  return (
    <Routes>
      <Route path="/" element={<Navigate to={isAuthenticated ? "/welcome" : "/login"} />} />
      <Route path="/login" element={isAuthenticated ? <Navigate to="/welcome" /> : <Login />} />
      <Route path="/signup" element={isAuthenticated ? <Navigate to="/welcome" /> : <Signup />} />
      <Route path="/auth/callback" element={<AuthCallback />} />
      <Route path="/welcome" element={<PrivateRoute><Welcome /></PrivateRoute>} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;