import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Home, Mountain, Info, User } from 'lucide-react';

export default function Navbar() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-black/80 backdrop-blur-md border-b border-amber-800/30 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('/home')}>
            <span className="text-2xl">🇪🇹</span>
            <span className="font-bold text-xl text-white hover:text-amber-400 transition">Visit Ethiopia</span>
          </div>
          <div className="flex items-center space-x-6">
            <button onClick={() => navigate('/home')} className="flex items-center space-x-1 text-gray-300 hover:text-amber-400 transition"><Home className="h-4 w-4" /><span>Home</span></button>
            <button className="flex items-center space-x-1 text-gray-300 hover:text-amber-400 transition"><Mountain className="h-4 w-4" /><span>Destinations</span></button>
            <button className="flex items-center space-x-1 text-gray-300 hover:text-amber-400 transition"><Info className="h-4 w-4" /><span>About</span></button>
            <div className="flex items-center space-x-3 border-l border-gray-700 pl-4">
              <div className="w-8 h-8 rounded-full bg-amber-700 flex items-center justify-center"><User className="h-4 w-4 text-white" /></div>
              <span className="text-sm font-medium text-white">{user?.fullname?.split(' ')[0] || user?.username}</span>
              <button onClick={handleLogout} className="flex items-center space-x-1 bg-red-600/40 px-3 py-1 rounded-full hover:bg-red-600/60 transition text-white"><LogOut className="h-4 w-4" /><span>Logout</span></button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}