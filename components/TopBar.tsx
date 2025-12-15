import React from 'react';
import { Heart, Flame, Gem } from 'lucide-react';
import { User } from '../types';

interface TopBarProps {
  user: User;
}

const TopBar: React.FC<TopBarProps> = ({ user }) => {
  return (
    <div className="flex justify-between items-center px-4 py-2 bg-white border-b border-gray-200 sticky top-0 z-20 h-16 max-w-md mx-auto w-full">
      <div className="flex items-center space-x-1 text-lingo-yellow-dark">
        <Flame className="w-6 h-6 fill-current" />
        <span className="font-bold">{user.streak}</span>
      </div>
      <div className="flex items-center space-x-1 text-lingo-blue">
        <Gem className="w-6 h-6 fill-current" />
        <span className="font-bold">{user.gems}</span>
      </div>
      <div className="flex items-center space-x-1 text-lingo-red">
        <Heart className="w-6 h-6 fill-current" />
        <span className="font-bold">{user.hearts}</span>
      </div>
    </div>
  );
};

export default TopBar;
