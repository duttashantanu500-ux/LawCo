
import React, { useState } from 'react';
import { User, LawyerProfile } from '../types';
import { PRACTICE_AREAS, COUNTRIES, LANGUAGES } from '../constants';
import { geminiService } from '../services/geminiService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface LawyerDashboardProps {
  user: User;
  onUpdateProfile: (profile: LawyerProfile) => void;
}

const LawyerDashboard: React.FC<LawyerDashboardProps> = ({ user, onUpdateProfile }) => {
  const profile = user.profile!;
  const [editingProfile, setEditingProfile] = useState<LawyerProfile>({ ...profile });
  const [isGeneratingBio, setIsGeneratingBio] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'analytics'>('profile');

  const statsData = [
    { name: 'Profile Views', value: 245, color: '#4F46E5' },
    { name: 'Consultations', value: 12, color: '#10B981' },
    { name: 'Bookmarks', value: 58, color: '#F59E0B' },
    { name: 'Reviews', value: 24, color: '#EC4899' },
  ];

  const handleGenerateBio = async () => {
    setIsGeneratingBio(true);
    const draft = await geminiService.generateBioDraft(editingProfile);
    setIsGeneratingBio(false);
    if (draft) {
      setEditingProfile(prev => ({ ...prev, bio: draft }));
    }
  };

  const handleSave = () => {
    onUpdateProfile(editingProfile);
    alert('Profile updated successfully!');
  };

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Professional Console</h1>
          <p className="text-gray-500">Manage your digital presence and practice visibility.</p>
        </div>
        <div className="flex bg-gray-100 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('profile')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'profile' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            My Profile
          </button>
          <button 
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'analytics' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Analytics
          </button>
        </div>
      </header>

      {activeTab === 'analytics' ? (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {statsData.map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.name}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                <div className="mt-2 text-[10px] font-bold text-green-500 bg-green-50 inline-block px-2 py-1 rounded-full uppercase">
                  <i className="fas fa-arrow-up mr-1"></i> 12% vs last month
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold mb-8">Performance Overview</h3>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={statsData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9CA3AF', fontWeight: 600 }} dy={10} />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{ fill: '#F9FAFB' }}
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="value" radius={[10, 10, 0, 0]} barSize={60}>
                    {statsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
              <h3 className="text-xl font-bold text-gray-800 border-b border-gray-100 pb-4">Professional Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-gray-50 border-gray-100 rounded-xl focus:ring-indigo-500 focus:bg-white transition-all py-3 px-4"
                    value={editingProfile.name}
                    onChange={(e) => setEditingProfile(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Practice Country</label>
                  <select 
                    className="w-full bg-gray-50 border-gray-100 rounded-xl focus:ring-indigo-500 focus:bg-white transition-all py-3 px-4"
                    value={editingProfile.country}
                    onChange={(e) => setEditingProfile(prev => ({ ...prev, country: e.target.value }))}
                  >
                    {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Practice Areas</label>
                <div className="flex flex-wrap gap-2">
                  {PRACTICE_AREAS.map(area => (
                    <button 
                      key={area}
                      onClick={() => {
                        const areas = editingProfile.practiceAreas.includes(area)
                          ? editingProfile.practiceAreas.filter(a => a !== area)
                          : [...editingProfile.practiceAreas, area];
                        setEditingProfile(prev => ({ ...prev, practiceAreas: areas }));
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
                        editingProfile.practiceAreas.includes(area)
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                          : 'bg-white border-gray-200 text-gray-500 hover:border-indigo-400'
                      }`}
                    >
                      {area}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Experience (Years)</label>
                  <input 
                    type="number" 
                    className="w-full bg-gray-50 border-gray-100 rounded-xl focus:ring-indigo-500 focus:bg-white transition-all py-3 px-4"
                    value={editingProfile.experience}
                    onChange={(e) => setEditingProfile(prev => ({ ...prev, experience: parseInt(e.target.value) || 0 }))}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Languages</label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {LANGUAGES.map(lang => (
                      <button 
                        key={lang}
                        onClick={() => {
                          const langs = editingProfile.languages.includes(lang)
                            ? editingProfile.languages.filter(l => l !== lang)
                            : [...editingProfile.languages, lang];
                          setEditingProfile(prev => ({ ...prev, languages: langs }));
                        }}
                        className={`px-3 py-1 text-xs font-medium rounded-lg border ${
                          editingProfile.languages.includes(lang) ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-white border-gray-200 text-gray-400'
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">Bio & Professional Summary</label>
                  <button 
                    onClick={handleGenerateBio}
                    disabled={isGeneratingBio}
                    className="text-[10px] font-bold bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full uppercase flex items-center hover:bg-indigo-100 transition-colors"
                  >
                    {isGeneratingBio ? <i className="fas fa-circle-notch fa-spin mr-1"></i> : <i className="fas fa-magic mr-1"></i>}
                    Draft with AI
                  </button>
                </div>
                <textarea 
                  rows={6}
                  className="w-full bg-gray-50 border-gray-100 rounded-xl focus:ring-indigo-500 focus:bg-white transition-all py-3 px-4 text-sm"
                  placeholder="Tell potential clients about your background and approach..."
                  value={editingProfile.bio}
                  onChange={(e) => setEditingProfile(prev => ({ ...prev, bio: e.target.value }))}
                />
              </div>

              <div className="pt-6 border-t border-gray-50">
                <button 
                  onClick={handleSave}
                  className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-bold shadow-xl hover:bg-indigo-700 transition-all hover:scale-105 active:scale-95"
                >
                  Save Profile Changes
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center">
              <div className="relative inline-block mb-6 group">
                <img 
                  src={editingProfile.imageUrl} 
                  className="w-32 h-32 rounded-full border-4 border-indigo-50 shadow-inner object-cover" 
                  alt="Profile"
                />
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs shadow-lg hover:scale-110 transition-transform">
                  <i className="fas fa-camera"></i>
                </button>
              </div>
              <h4 className="text-xl font-bold text-gray-900">{editingProfile.name}</h4>
              <p className="text-gray-400 text-sm mb-4">{editingProfile.practiceAreas[0]}</p>
              
              <div className="bg-gray-50 rounded-2xl p-4 flex justify-around border border-gray-100">
                <div>
                  <div className="text-lg font-bold text-gray-900">{editingProfile.rating}</div>
                  <div className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Rating</div>
                </div>
                <div className="w-px bg-gray-200"></div>
                <div>
                  <div className="text-lg font-bold text-gray-900">{editingProfile.experience}</div>
                  <div className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Years</div>
                </div>
              </div>
            </div>

            <div className="bg-indigo-900 rounded-3xl p-8 text-white relative overflow-hidden">
              <h4 className="text-lg font-bold mb-4">Verification Status</h4>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-white text-xl">
                  <i className="fas fa-shield-check"></i>
                </div>
                <div>
                  <div className="text-sm font-bold">Gold Certified</div>
                  <div className="text-xs text-indigo-300">Expires Dec 2024</div>
                </div>
              </div>
              <p className="text-sm text-indigo-200 leading-relaxed mb-6">Your profile is currently boosted in search results for your region.</p>
              <button className="w-full bg-white text-indigo-900 py-3 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors">
                View Certificate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LawyerDashboard;
