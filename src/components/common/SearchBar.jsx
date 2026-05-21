import React from 'react';
import { Search } from 'lucide-react';

export default function SearchBar({ placeholder = 'Search...', className = '' }) {
  return (
    <div className={`flex items-center border border-slate-200 rounded-figma-md px-3 py-2 bg-white ${className}`}>
      <Search size={18} className="text-slate-400 mr-2 flex-shrink-0" />
      <input 
        type="text" 
        placeholder={placeholder} 
        className="border-none outline-none w-full text-sm font-sans text-slate-900 placeholder:text-slate-400 bg-transparent"
      />
    </div>
  );
}
