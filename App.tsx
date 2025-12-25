
import React, { useState, useEffect, useMemo } from 'react';
import { User, UserRole, LawyerProfile, FilterOptions, AuthState } from './types';
import { INITIAL_LAWYERS, PRACTICE_AREAS, COUNTRIES } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LawyerCard from './components/LawyerCard';
import FilterSidebar from './components/FilterSidebar';
import UserDashboard from './components/UserDashboard';
import LawyerDashboard from './components/LawyerDashboard';
import AuthModal from './components/AuthModal';

const App: React.FC = () => {
  const [auth, setAuth] = useState<AuthState>({ user: null, token: null });
  const [lawyers, setLawyers] = useState<LawyerProfile[]>(INITIAL_LAWYERS);
  const [filters, setFilters] = useState<FilterOptions>({
    country: '',
    practiceArea: '',
    minExperience: 0
  });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [view, setView] = useState<'home' | 'dashboard'>('home');

  // Persist auth (mocking JWT)
  useEffect(() => {
    const savedAuth = localStorage.getItem('lawconow_auth');
    if (savedAuth) {
      setAuth(JSON.parse(savedAuth));
    }
  }, []);

  const handleLogin = (user: User) => {
    const newAuth = { user, token: 'mock-jwt-token' };
    setAuth(newAuth);
    localStorage.setItem('lawconow_auth', JSON.stringify(newAuth));
    setIsAuthModalOpen(false);
  };

  const handleLogout = () => {
    setAuth({ user: null, token: null });
    localStorage.removeItem('lawconow_auth');
    setView('home');
  };

  const filteredLawyers = useMemo(() => {
    return lawyers.filter(lawyer => {
      const countryMatch = !filters.country || lawyer.country === filters.country;
      const practiceMatch = !filters.practiceArea || lawyer.practiceAreas.includes(filters.practiceArea);
      const expMatch = lawyer.experience >= filters.minExperience;
      return countryMatch && practiceMatch && expMatch;
    });
  }, [lawyers, filters]);

  const toggleBookmark = (lawyerId: string) => {
    if (!auth.user) {
      setIsAuthModalOpen(true);
      return;
    }
    const updatedUser = { ...auth.user };
    const bookmarks = updatedUser.bookmarks || [];
    if (bookmarks.includes(lawyerId)) {
      updatedUser.bookmarks = bookmarks.filter(id => id !== lawyerId);
    } else {
      updatedUser.bookmarks = [...bookmarks, lawyerId];
    }
    setAuth(prev => ({ ...prev, user: updatedUser }));
    localStorage.setItem('lawconow_auth', JSON.stringify({ ...auth, user: updatedUser }));
  };

  const updateLawyerProfile = (updatedProfile: LawyerProfile) => {
    setLawyers(prev => prev.map(l => l.id === updatedProfile.id ? updatedProfile : l));
    if (auth.user) {
      const updatedUser = { ...auth.user, profile: updatedProfile };
      setAuth(prev => ({ ...prev, user: updatedUser }));
      localStorage.setItem('lawconow_auth', JSON.stringify({ ...auth, user: updatedUser }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <Navbar 
        user={auth.user} 
        onLoginClick={() => setIsAuthModalOpen(true)} 
        onLogout={handleLogout}
        onDashboardClick={() => setView('dashboard')}
        onHomeClick={() => setView('home')}
      />

      {view === 'home' ? (
        <>
          <Hero onSearch={(f) => setFilters(prev => ({ ...prev, ...f }))} />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
            <div className="flex flex-col md:flex-row gap-8">
              <aside className="w-full md:w-64 flex-shrink-0">
                <FilterSidebar filters={filters} setFilters={setFilters} />
              </aside>
              
              <main className="flex-1">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {filteredLawyers.length} Legal Experts Found
                  </h2>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredLawyers.map(lawyer => (
                    <LawyerCard 
                      key={lawyer.id} 
                      lawyer={lawyer} 
                      isBookmarked={auth.user?.bookmarks?.includes(lawyer.id)}
                      onToggleBookmark={() => toggleBookmark(lawyer.id)}
                    />
                  ))}
                </div>

                {filteredLawyers.length === 0 && (
                  <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-100">
                    <div className="text-5xl mb-4 text-gray-300">
                      <i className="fas fa-search"></i>
                    </div>
                    <h3 className="text-xl font-medium text-gray-600">No lawyers found matching your criteria.</h3>
                    <button 
                      onClick={() => setFilters({ country: '', practiceArea: '', minExperience: 0 })}
                      className="mt-4 text-indigo-600 font-semibold hover:text-indigo-800"
                    >
                      Clear all filters
                    </button>
                  </div>
                )}
              </main>
            </div>
          </div>
        </>
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          {auth.user?.role === UserRole.USER ? (
            <UserDashboard 
              user={auth.user} 
              bookmarkedLawyers={lawyers.filter(l => auth.user?.bookmarks?.includes(l.id))} 
              onToggleBookmark={toggleBookmark}
            />
          ) : (
            <LawyerDashboard 
              user={auth.user!} 
              onUpdateProfile={updateLawyerProfile}
            />
          )}
        </div>
      )}

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onLogin={handleLogin} 
      />

      <footer className="mt-20 border-t border-gray-200 py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <span className="text-indigo-600 font-bold text-xl"><i className="fas fa-gavel mr-2"></i>LawCoNow</span>
          </div>
          <p className="text-gray-500 text-sm">© 2024 LawCoNow Global Legal Network. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
