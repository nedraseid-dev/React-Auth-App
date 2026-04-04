import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function AuthCallback() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');
    const userParam = params.get('user');
    if (token && userParam) {
      localStorage.setItem('token', token);
      window.dispatchEvent(new Event('storage'));
      navigate('/home');
    } else {
      navigate('/login');
    }
  }, [location, navigate]);

  return <div className="text-center p-8">Completing sign in...</div>;
}