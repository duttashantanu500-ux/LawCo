
import React from 'react';
import { FilterOptions } from '../types';
import { COUNTRIES, PRACTICE_AREAS } from '../constants';

interface FilterSidebarProps {
  filters: FilterOptions;
  setFilters: React.Dispatch<React.SetStateAction<FilterOptions>>;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({ filters, setFilters }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-8 sticky top-24">
      <div>
        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">Location</h3>
        <select 
          className="w-full rounded-xl border-gray-200 text-sm focus:ring-indigo-500 focus:border-indigo-500 py-3"
          value={filters.country}
          onChange={(e) => setFilters(prev => ({ ...prev, country: e.target.value }))}
        >
          <option value="">All Countries</option>
          {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div>
        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">Practice Area</h3>
        <div className="space-y-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
          {PRACTICE_AREAS.map(area => (
            <label key={area} className="flex items-center group cursor-pointer">
              <input 
                type="radio" 
                name="practiceArea"
                checked={filters.practiceArea === area}
                onChange={() => setFilters(prev => ({ ...prev, practiceArea: area }))}
                className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
              />
              <span className="ml-3 text-sm text-gray-600 group-hover:text-indigo-600 transition-colors">
                {area}
              </span>
            </label>
          ))}
          <label className="flex items-center group cursor-pointer">
            <input 
              type="radio" 
              name="practiceArea"
              checked={filters.practiceArea === ''}
              onChange={() => setFilters(prev => ({ ...prev, practiceArea: '' }))}
              className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
            />
            <span className="ml-3 text-sm text-gray-600 group-hover:text-indigo-600 transition-colors font-semibold">
              All Areas
            </span>
          </label>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest">Experience</h3>
          <span className="text-xs font-bold text-indigo-600">{filters.minExperience}+ yrs</span>
        </div>
        <input 
          type="range" 
          min="0" 
          max="30" 
          step="1"
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          value={filters.minExperience}
          onChange={(e) => setFilters(prev => ({ ...prev, minExperience: parseInt(e.target.value) }))}
        />
        <div className="flex justify-between mt-2 text-[10px] text-gray-400 font-bold uppercase">
          <span>Entry</span>
          <span>Expert</span>
        </div>
      </div>

      <button 
        onClick={() => setFilters({ country: '', practiceArea: '', minExperience: 0 })}
        className="w-full py-3 text-sm font-bold text-gray-500 hover:text-indigo-600 transition-colors border border-gray-100 rounded-xl hover:bg-gray-50"
      >
        Reset Filters
      </button>
    </div>
  );
};

export default FilterSidebar;
