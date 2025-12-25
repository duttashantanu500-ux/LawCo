
import React from 'react';
import { LawyerProfile } from '../types';

interface LawyerCardProps {
  lawyer: LawyerProfile;
  isBookmarked?: boolean;
  onToggleBookmark: () => void;
}

const LawyerCard: React.FC<LawyerCardProps> = ({ lawyer, isBookmarked, onToggleBookmark }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all group flex flex-col">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={lawyer.imageUrl} 
          alt={lawyer.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onToggleBookmark();
            }}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
              isBookmarked 
                ? 'bg-red-500 text-white' 
                : 'bg-white/90 text-gray-600 hover:text-red-500 backdrop-blur-sm'
            }`}
          >
            <i className={`${isBookmarked ? 'fas' : 'far'} fa-heart`}></i>
          </button>
        </div>
        <div className="absolute bottom-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-800 border border-gray-100">
            <i className="fas fa-star text-yellow-400 mr-1"></i>
            {lawyer.rating.toFixed(1)}
          </span>
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-bold text-gray-900 leading-tight mb-1">{lawyer.name}</h3>
            <p className="text-sm text-indigo-600 font-semibold">
              <i className="fas fa-location-dot mr-1 text-xs"></i> {lawyer.country}
            </p>
          </div>
        </div>
        
        <p className="text-sm text-gray-600 line-clamp-3 mb-4 flex-1 italic">
          "{lawyer.bio}"
        </p>
        
        <div className="space-y-3 pt-4 border-t border-gray-50">
          <div className="flex flex-wrap gap-2">
            {lawyer.practiceAreas.map(area => (
              <span key={area} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-[10px] font-bold uppercase tracking-wider">
                {area}
              </span>
            ))}
          </div>
          
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span><i className="fas fa-briefcase mr-1"></i> {lawyer.experience}y Experience</span>
            <span><i className="fas fa-language mr-1"></i> {lawyer.languages.length} Languages</span>
          </div>
        </div>
        
        <button className="mt-5 w-full bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-indigo-600 transition-colors">
          View Detailed Profile
        </button>
      </div>
    </div>
  );
};

export default LawyerCard;
