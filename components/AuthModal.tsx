
import React, { useState } from 'react';
import { User, UserRole, LawyerProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: User) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [role, setRole] = useState<UserRole>(UserRole.USER);
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // MOCK LOGIN / REGISTER
    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email: formData.email || 'user@example.com',
      name: formData.name || 'John Doe',
      role: role,
      bookmarks: [],
    };

    if (role === UserRole.LAWYER) {
      mockUser.profile = {
        id: 'l_new',
        userId: mockUser.id,
        name: mockUser.name,
        email: mockUser.email,
        country: 'United States',
        practiceAreas: ['Corporate Law'],
        experience: 5,
        languages: ['English'],
        bio: 'Fresh legal profile on LawCoNow. Update your bio in the dashboard!',
        rating: 0,
        imageUrl: `https://picsum.photos/seed/${mockUser.id}/400/400`
      };
    }

    onLogin(mockUser);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm animate-fade-in" onClick={onClose}></div>
      
      <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl relative overflow-hidden animate-slide-up">
        <div className="bg-indigo-600 h-2"></div>
        <div className="p-10">
          <button onClick={onClose} className="absolute top-8 right-8 text-gray-400 hover:text-gray-900 transition-colors">
            <i className="fas fa-times text-xl"></i>
          </button>
          
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
              {isRegister ? 'Join the network' : 'Welcome back'}
            </h2>
            <p className="text-gray-500 font-medium">
              Access the world's top legal experts
            </p>
          </div>

          <div className="flex bg-gray-100 p-1 rounded-2xl mb-8">
            <button 
              onClick={() => setRole(UserRole.USER)}
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${role === UserRole.USER ? 'bg-white shadow-md text-indigo-600' : 'text-gray-500'}`}
            >
              I am a Client
            </button>
            <button 
              onClick={() => setRole(UserRole.LAWYER)}
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${role === UserRole.LAWYER ? 'bg-white shadow-md text-indigo-600' : 'text-gray-500'}`}
            >
              I am a Lawyer
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div>
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  className="w-full px-5 py-4 bg-gray-50 border-transparent rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none text-gray-700 font-medium"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData(p => ({...p, name: e.target.value}))}
                />
              </div>
            )}
            <div>
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full px-5 py-4 bg-gray-50 border-transparent rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none text-gray-700 font-medium"
                required
                value={formData.email}
                onChange={(e) => setFormData(p => ({...p, email: e.target.value}))}
              />
            </div>
            <div>
              <input 
                type="password" 
                placeholder="Password" 
                className="w-full px-5 py-4 bg-gray-50 border-transparent rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none text-gray-700 font-medium"
                required
              />
            </div>
            
            <button 
              type="submit"
              className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all hover:-translate-y-1 active:translate-y-0 mt-4"
            >
              {isRegister ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-500 text-sm font-medium">
              {isRegister ? 'Already have an account?' : "Don't have an account yet?"}{' '}
              <button 
                onClick={() => setIsRegister(!isRegister)}
                className="text-indigo-600 font-bold hover:underline"
              >
                {isRegister ? 'Sign in here' : 'Join now'}
              </button>
            </p>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes slide-up {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-slide-up { animation: slide-up 0.4s ease-out; }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
      `}</style>
    </div>
  );
};

export default AuthModal;
