import { LogOut, User, Mail, MapPin, Calendar, UserCircle } from 'lucide-react';

const Welcome = ({ user, onLogout }) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'Not specified';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const calculateAge = (birthdate) => {
    if (!birthdate) return 'Not specified';
    const today = new Date();
    const birthDate = new Date(birthdate);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-3xl">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden transition-colors duration-300">
          <div className="p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-blue-100 dark:bg-blue-900/30 mb-4 transition-colors duration-300">
                <User className="h-12 w-12 text-blue-600 dark:text-blue-400" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2 transition-colors duration-300">
                Welcome, {user.fullName?.split(' ')[0] || 'User'}!
              </h2>
              <p className="text-slate-600 dark:text-slate-300 transition-colors duration-300">
                We're glad to have you back. Here's your profile information:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center space-x-3 p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 transition-colors duration-300">
                <UserCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Full Name</p>
                  <p className="font-medium text-slate-900 dark:text-white">{user.fullName || 'Not specified'}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 transition-colors duration-300">
                <UserCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Username</p>
                  <p className="font-medium text-slate-900 dark:text-white">{user.username || 'Not specified'}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 transition-colors duration-300">
                <Mail className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Email</p>
                  <p className="font-medium text-slate-900 dark:text-white">{user.email || 'Not specified'}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 transition-colors duration-300">
                <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Location</p>
                  <p className="font-medium text-slate-900 dark:text-white">{user.location || 'Not specified'}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 transition-colors duration-300">
                <Calendar className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Birthdate</p>
                  <p className="font-medium text-slate-900 dark:text-white">{formatDate(user.birthdate)}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 transition-colors duration-300">
                <Calendar className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Age</p>
                  <p className="font-medium text-slate-900 dark:text-white">{calculateAge(user.birthdate)} years</p>
                </div>
              </div>
            </div>

            <button
              onClick={onLogout}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-lg transition duration-200 flex items-center justify-center gap-2"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;