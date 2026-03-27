import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect, createContext, useContext } from 'react';
import { Sun, Moon, LogIn, UserPlus, X } from 'lucide-react';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Welcome from './pages/Welcome';

// Create Theme Context
const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Theme Provider Component
const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Social Auth Modal Component
const SocialAuthModal = ({ isOpen, onClose, onSocialAuth, mode = 'login' }) => {
  const [socialLoading, setSocialLoading] = useState(null);

  // Custom Icons
  const GoogleIcon = ({ className = "h-5 w-5" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );

  const GitHubIcon = ({ className = "h-5 w-5" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.03-2.682-.103-.253-.447-1.27.098-2.646 0 0 .84-.269 2.75 1.025.8-.223 1.65-.334 2.5-.334.85 0 1.7.111 2.5.334 1.91-1.294 2.75-1.025 2.75-1.025.545 1.376.201 2.393.099 2.646.64.698 1.03 1.591 1.03 2.682 0 3.841-2.337 4.687-4.565 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
    </svg>
  );

  const TwitterIcon = ({ className = "h-5 w-5" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );

  const AppleIcon = ({ className = "h-5 w-5" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M14.94 5.19A4.38 4.38 0 0 0 16 2.5a4.38 4.38 0 0 0-2.06 2.69 4.05 4.05 0 0 0-.97 2.68 3.7 3.7 0 0 0 1.97-.68zM18.5 9.5a5.49 5.49 0 0 0-4.18-1.87 4.52 4.52 0 0 0-3.42 1.54 4.16 4.16 0 0 1-2.54 1.09 4.58 4.58 0 0 0-1.6-.28 5.21 5.21 0 0 0-3.33 1.23 6.16 6.16 0 0 0-2.43 4.34 8.67 8.67 0 0 0 1.18 4.62 6.67 6.67 0 0 0 2.63 2.57 5.51 5.51 0 0 0 2.62.69 4.61 4.61 0 0 0 2.77-.88 4.5 4.5 0 0 1 2.6-.89 4.6 4.6 0 0 1 2.6.89 4.49 4.49 0 0 0 2.77.88 5.56 5.56 0 0 0 2.63-.69 6.53 6.53 0 0 0 2.62-2.57 8.17 8.17 0 0 0 1.18-4.62 5.73 5.73 0 0 0-2.9-4.75z"/>
    </svg>
  );

  const handleSocialAuth = (provider) => {
    setSocialLoading(provider);
    
    setTimeout(() => {
      const mockUser = {
        fullName: `${provider.charAt(0).toUpperCase() + provider.slice(1)} User`,
        username: `${provider.toLowerCase()}_user_${Math.floor(Math.random() * 1000)}`,
        email: `${provider.toLowerCase()}_user_${Date.now()}@example.com`,
        location: 'Connected via ' + provider,
        birthdate: '1990-01-01',
        authProvider: provider,
      };
      
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      let user = users.find(u => u.email === mockUser.email);
      
      if (!user) {
        users.push(mockUser);
        localStorage.setItem('users', JSON.stringify(users));
        user = mockUser;
      }
      
      onSocialAuth(user);
      onClose();
      setSocialLoading(null);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {mode === 'login' ? 'Sign in with' : 'Sign up with'}
            </h3>
            <button
              onClick={onClose}
              className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
            >
              <X className="h-5 w-5 text-slate-500 dark:text-slate-400" />
            </button>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => handleSocialAuth('Google')}
              disabled={socialLoading}
              className="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {socialLoading === 'Google' ? (
                <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <GoogleIcon className="h-5 w-5" />
              )}
              <span className="text-slate-700 dark:text-slate-300 font-medium">
                {socialLoading === 'Google' ? 'Connecting...' : `Continue with Google`}
              </span>
            </button>

            <button
              onClick={() => handleSocialAuth('GitHub')}
              disabled={socialLoading}
              className="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {socialLoading === 'GitHub' ? (
                <div className="w-5 h-5 border-2 border-gray-600 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <GitHubIcon className="h-5 w-5 text-slate-700 dark:text-slate-300" />
              )}
              <span className="text-slate-700 dark:text-slate-300 font-medium">
                {socialLoading === 'GitHub' ? 'Connecting...' : `Continue with GitHub`}
              </span>
            </button>

            <button
              onClick={() => handleSocialAuth('Twitter')}
              disabled={socialLoading}
              className="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {socialLoading === 'Twitter' ? (
                <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <TwitterIcon className="h-5 w-5 text-blue-400" />
              )}
              <span className="text-slate-700 dark:text-slate-300 font-medium">
                {socialLoading === 'Twitter' ? 'Connecting...' : `Continue with Twitter`}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Top Bar Component
const TopBar = ({ onSocialAuth }) => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('login');

  const handleOpenModal = (mode) => {
    setModalMode(mode);
    setIsModalOpen(true);
  };

  return (
    <>
      <div className="fixed top-0 right-0 z-40 p-4">
        <div className="flex gap-2">
          <button
            onClick={() => handleOpenModal('signup')}
            className="p-2 rounded-lg bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-all duration-200 border border-slate-200 dark:border-slate-700"
            aria-label="Social signup"
          >
            <UserPlus className="h-5 w-5 text-green-600 dark:text-green-400" />
          </button>
        </div>
      </div>

      <SocialAuthModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSocialAuth={onSocialAuth}
        mode={modalMode}
      />
    </>
  );
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      setCurrentUser(JSON.parse(user));
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    setCurrentUser(userData);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setCurrentUser(null);
    setIsAuthenticated(false);
  };

  const handleSocialAuth = (userData) => {
    handleLogin(userData);
  };

  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 transition-colors duration-300">
          <TopBar onSocialAuth={handleSocialAuth} />
          <Routes>
            <Route 
              path="/" 
              element={
                isAuthenticated ? 
                  <Navigate to="/welcome" replace /> : 
                  <Navigate to="/login" replace />
              } 
            />
            <Route 
              path="/login" 
              element={
                isAuthenticated ? 
                  <Navigate to="/welcome" replace /> : 
                  <Login onLogin={handleLogin} />
              } 
            />
            <Route 
              path="/signup" 
              element={
                isAuthenticated ? 
                  <Navigate to="/welcome" replace /> : 
                  <Signup onSignup={handleLogin} />
              } 
            />
            <Route 
              path="/welcome" 
              element={
                isAuthenticated ? 
                  <Welcome user={currentUser || {}} onLogout={handleLogout} /> : 
                  <Navigate to="/login" replace />
              } 
            />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;