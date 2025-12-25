
import React from 'react';
import { User, UserRole } from '../types';

interface NavbarProps {
  user: User | null;
  onLoginClick: () => void;
  onLogout: () => void;
  onDashboardClick: () => void;
  onHomeClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLoginClick, onLogout, onDashboardClick, onHomeClick }) => {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div 
              className="flex-shrink-0 flex items-center cursor-pointer group"
              onClick={onHomeClick}
            >
              <i className="fas fa-scale-balanced text-indigo-600 text-2xl mr-2 group-hover:scale-110 transition-transform"></i>
              <span className="text-2xl font-extrabold tracking-tight text-gray-900">
                Law<span className="text-indigo-600">Co</span>Now
              </span>
            </div>
            <div className="hidden sm:ml-8 sm:flex sm:space-x-8">
              <button 
                onClick={onHomeClick}
                className="text-gray-600 hover:text-indigo-600 px-3 py-2 text-sm font-medium transition-colors"
              >
                Find a Lawyer
              </button>
              <a href="#" className="text-gray-600 hover:text-indigo-600 px-3 py-2 text-sm font-medium transition-colors">How it works</a>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <button 
                  onClick={onDashboardClick}
                  className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100 px-4 py-2 rounded-lg text-sm font-semibold transition-all border border-indigo-100"
                >
                  <i className="fas fa-columns mr-2"></i>
                  {user.role === UserRole.LAWYER ? 'Lawyer Dashboard' : 'My Bookmarks'}
                </button>
                <div className="h-8 w-px bg-gray-200"></div>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold shadow-inner">
                    {user.name.charAt(0)}
                  </div>
                  <button 
                    onClick={onLogout}
                    className="text-gray-500 hover:text-red-600 text-sm font-medium"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button 
                  onClick={onLoginClick}
                  className="text-gray-600 hover:text-gray-900 px-4 py-2 text-sm font-medium"
                >
                  Sign In
                </button>
                <button 
                  onClick={onLoginClick}
                  className="bg-indigo-600 text-white hover:bg-indigo-700 px-5 py-2 rounded-lg text-sm font-bold shadow-md transition-all active:scale-95"
                >
                  Join LawCoNow
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
