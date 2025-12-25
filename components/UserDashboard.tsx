
import React from 'react';
import { User, LawyerProfile } from '../types';
import LawyerCard from './LawyerCard';

interface UserDashboardProps {
  user: User;
  bookmarkedLawyers: LawyerProfile[];
  onToggleBookmark: (id: string) => void;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ user, bookmarkedLawyers, onToggleBookmark }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user.name}</h1>
          <p className="text-gray-500">Manage your saved legal experts and active consultations.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
              <i className="fas fa-heart"></i>
            </div>
            <div>
              <div className="text-xl font-bold text-gray-900">{bookmarkedLawyers.length}</div>
              <div className="text-xs font-medium text-gray-400 uppercase">Bookmarks</div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <i className="fas fa-calendar-check"></i>
            </div>
            <div>
              <div className="text-xl font-bold text-gray-900">0</div>
              <div className="text-xs font-medium text-gray-400 uppercase">Consultations</div>
            </div>
          </div>
        </div>
      </header>

      <section>
        <div className="flex items-center space-x-2 mb-6">
          <h2 className="text-xl font-bold text-gray-800">Your Bookmarked Lawyers</h2>
          <div className="flex-1 h-px bg-gray-100"></div>
        </div>
        
        {bookmarkedLawyers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookmarkedLawyers.map(lawyer => (
              <LawyerCard 
                key={lawyer.id} 
                lawyer={lawyer} 
                isBookmarked={true}
                onToggleBookmark={() => onToggleBookmark(lawyer.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-gray-200">
            <div className="text-6xl text-gray-200 mb-6">
              <i className="far fa-bookmark"></i>
            </div>
            <h3 className="text-xl font-bold text-gray-600 mb-2">Your wishlist is empty</h3>
            <p className="text-gray-400 mb-8 max-w-sm mx-auto">Browse our directory to find lawyers and bookmark them for easy access later.</p>
            <button className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-all">
              Discover Lawyers
            </button>
          </div>
        )}
      </section>

      <section className="bg-gradient-to-r from-indigo-600 to-indigo-800 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-xl">
          <h2 className="text-2xl font-bold mb-4">Premium Membership</h2>
          <p className="text-indigo-100 mb-6">Unlock direct messaging, document reviews, and priority consultations with our Top Tier legal network.</p>
          <button className="bg-white text-indigo-700 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors">
            Upgrade Account
          </button>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-indigo-400/20 rounded-full mr-10 mb-10 blur-2xl"></div>
      </section>
    </div>
  );
};

export default UserDashboard;
