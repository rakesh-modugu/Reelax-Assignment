import React from 'react';
import SearchBar from '../common/SearchBar';
import Button from '../common/Button';
import { Plus, User, Menu } from 'lucide-react';

function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white border-b border-slate-200">
      
      {/* Search Bar on the left side */}
      <div className="flex-1 max-w-[400px]">
        <SearchBar placeholder="Find influencers to collaborate with" />
      </div>
      
      {/* Buttons and Profile on the right side */}
      <div className="flex items-center gap-4">
        
        {/* Upgrade Button */}
        <Button variant="secondary">
          <span className="text-base leading-none">✨</span> Upgrade
        </Button>
        
        {/* Create Campaign Button */}
        <Button variant="primary">
          <Plus size={16} /> Create Campaign
        </Button>
        
        {/* Profile Menu Icon */}
        <div className="flex items-center gap-2 cursor-pointer ml-2">
          <div className="w-8 h-8 bg-blue-100 text-brand-500 rounded-full flex items-center justify-center">
            <User size={18} />
          </div>
          <Menu size={20} className="text-slate-500" />
        </div>
        
      </div>
    </header>
  );
}

export default Header;
