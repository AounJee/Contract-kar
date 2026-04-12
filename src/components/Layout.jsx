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
    </div>
  );
};

export default Layout;
