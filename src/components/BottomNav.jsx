import React from 'react';
import { Home, Grid, PlusCircle, FileText, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const BottomNav = () => {
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Grid, label: 'Categories', path: '/browse' },
    { icon: PlusCircle, label: 'Post Job', path: '/post-job' },
    { icon: FileText, label: 'Bookings', path: '#' },
    { icon: User, label: 'Profile', path: '/settings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-end pb-4 px-4 bg-[#ffffff] dark:bg-stone-950 z-50 rounded-t-3xl border-t-[0.5px] border-stone-200/15 shadow-[0_-10px_30px_rgba(0,0,0,0.04)] md:hidden">
      {navItems.map((item, index) => {
        const IsActive = location.pathname === item.path;
        const Icon = item.icon;
        
        if (index === 0 && IsActive) {
          return (
            <Link key={index} to={item.path} className="flex flex-col items-center justify-center bg-[#1A6B47] text-white rounded-full p-3 mb-2 scale-110 shadow-lg">
              <Icon size={24} />
              <span className="font-body text-[10px] font-bold uppercase tracking-widest mt-1">{item.label}</span>
            </Link>
          );
        }

        return (
          <Link key={index} to={item.path} className={`flex flex-col items-center justify-center p-2 transition-all ${IsActive ? 'text-[#1A6B47]' : 'text-stone-500 dark:text-stone-400'} hover:text-[#1A6B47]`}>
            <Icon size={24} />
            <span className="font-body text-[10px] font-bold uppercase tracking-widest mt-1">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};

export default BottomNav;
