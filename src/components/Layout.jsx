import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import BottomNav from './BottomNav';

const Layout = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/auth';

  return (
    <div className="min-h-screen bg-background">
      {!isAuthPage && <Header />}
      <main className={isAuthPage ? 'pt-0' : 'pt-0'}>
        <Outlet />
      </main>
      {!isAuthPage && <BottomNav />}
      {/* FAB for Desktop */}
      <div className="fixed right-8 bottom-8 hidden md:block z-50">
        <button className="bg-primary hover:bg-primary-container text-white p-4 rounded-full shadow-2xl flex items-center space-x-3 transition-all hover:scale-110 active:scale-95 group">
          <span className="material-symbols-outlined">map</span>
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap font-bold">Search Jobs Near Me</span>
        </button>
      </div>
    </div>
  );
};

export default Layout;
