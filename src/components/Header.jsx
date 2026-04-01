import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search } from 'lucide-react';

const Header = () => {
  const location = useLocation();
  
  return (
    <header className="fixed top-0 w-full z-50 bg-[#fcf9f4]/80 dark:bg-stone-900/80 backdrop-blur-md shadow-[0px_24px_48px_rgba(28,28,25,0.06)]">
      <nav className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        <Link to="/" className="font-headline font-black text-[#1A6B47] dark:text-[#2d8d62] text-2xl tracking-tighter">
          Contract-kar
        </Link>
        
        <div className="hidden md:flex items-center space-x-8">
          <Link 
            to="/browse" 
            className={`${location.pathname === '/browse' ? 'text-[#1A6B47] border-[#D4881E]' : 'text-stone-600 border-transparent'} border-b-2 pb-1 font-medium hover:text-[#D4881E] transition-colors duration-300`}
          >
            Kaam Dhundo
          </Link>
          <Link 
            to="/post-job" 
            className={`${location.pathname === '/post-job' ? 'text-[#1A6B47] border-[#D4881E]' : 'text-stone-600 border-transparent'} border-b-2 pb-1 font-medium hover:text-[#D4881E] transition-colors duration-300`}
          >
            Kaam Do
          </Link>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="hidden lg:flex items-center bg-surface-container-lowest px-4 py-2 rounded-full shadow-sm mr-2 border border-surface-variant/30">
            <Search className="text-primary w-4 h-4 mr-2" />
            <input 
              className="bg-transparent border-none focus:ring-0 font-headline italic text-sm w-48" 
              placeholder="Search kaam..." 
              type="text"
            />
          </div>

          {/* Logged In State (Simulated for Browse/Post Job) */}
          {['/browse', '/post-job'].includes(location.pathname) ? (
            <div className="flex items-center space-x-2">
              <button className="p-2 text-stone-600 hover:text-primary transition-colors relative">
                <span className="material-symbols-outlined">notifications</span>
                <span className="absolute top-2 right-2 w-2 h-2 bg-secondary rounded-full border-2 border-surface"></span>
              </button>
              <button className="p-1 rounded-full border-2 border-transparent hover:border-primary transition-all overflow-hidden">
                <span className="material-symbols-outlined text-3xl text-stone-600">account_circle</span>
              </button>
            </div>
          ) : (
            <>
              <Link to="/auth" className="px-6 py-2 rounded-full border-2 border-primary text-primary font-bold hover:bg-primary/5 transition-all duration-150 active:scale-95">
                Login
              </Link>
              <Link to="/auth" className="hidden sm:block px-6 py-2 rounded-full bg-primary text-on-primary font-bold shadow-md hover:opacity-90 transition-all duration-150 active:scale-95">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
