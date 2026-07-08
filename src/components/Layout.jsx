import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import BottomNav from './BottomNav';
import AnimatedBackground from './AnimatedBackground';

const Layout = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/auth';

  return (
    <div className="relative min-h-screen bg-background">
      <AnimatedBackground />
      {!isAuthPage && <Header />}
      <main className="relative z-10">
        <Outlet />
      </main>
      {!isAuthPage && <BottomNav />}
    </div>
  );
};

export default Layout;
