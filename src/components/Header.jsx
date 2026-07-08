import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, LogOut, User, ChevronDown, Bell, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext'; // Import Auth rules
import Logo from './Logo';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  const notifRef = useRef(null);

  // Use global auth state
  const { user, logout } = useAuth();

  // Close menus when clicking outside either dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Track scroll for navbar enhancement
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the mobile sheet whenever the route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleLogout = async () => {
    setUserMenuOpen(false);
    await logout();
    navigate('/');
  };

  const closeMenus = () => {
    setUserMenuOpen(false);
    setNotifOpen(false);
  };

  const navItems = [
    { to: '/browse', label: 'Kaam Dhundo' },
    { to: '/post-job', label: 'Kaam Do' },
  ];

  const navLink = (to, label) => {
    const isActive = location.pathname === to;
    return (
      <Link
        key={to}
        to={to}
        className={`group relative px-1 py-1 font-bold text-sm uppercase tracking-wider transition-colors duration-300 ${
          isActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
        }`}
      >
        {label}
        <span
          className={`absolute -bottom-1 left-0 h-0.5 bg-secondary rounded-full transition-all duration-300 ${
            isActive ? 'w-full' : 'w-0 group-hover:w-full'
          }`}
        />
      </Link>
    );
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 backdrop-blur-xl ${
        scrolled
          ? 'bg-surface-bright/95 shadow-lg shadow-stone-900/5 border-b border-outline-variant/20'
          : 'bg-background/90 border-b border-transparent'
      }`}
    >
      <nav className="flex justify-between items-center px-4 sm:px-6 py-3.5 max-w-7xl mx-auto">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group shrink-0" aria-label="Contract-kar home">
          <Logo className="w-9 h-9 shadow-md shadow-primary/20 group-hover:shadow-lg group-hover:shadow-primary/30 transition-shadow" />
          <span className="font-headline font-black text-primary text-xl tracking-tighter">
            Contract-kar
          </span>
        </Link>

        {/* Nav Links (desktop) */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => navLink(item.to, item.label))}
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2 sm:gap-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const val = e.target.search.value;
              if (val.trim()) navigate(`/browse?search=${encodeURIComponent(val)}`);
            }}
            className="hidden lg:flex items-center bg-surface-container-low px-4 py-2 rounded-full border border-outline-variant/20 hover:border-primary/30 focus-within:border-primary/50 transition-colors"
          >
            <Search className="text-primary w-4 h-4 mr-2" />
            <input
              name="search"
              className="bg-transparent border-none focus:ring-0 font-headline italic text-sm w-44 placeholder:text-stone-400"
              placeholder="Search kaam..."
              type="text"
            />
          </form>

          {/* Logged In State check using Auth hook */}
          {user ? (
            <div className="flex items-center gap-2">
              <div className="relative" ref={notifRef}>
                <button
                  onClick={() => {
                    setNotifOpen(!notifOpen);
                    setUserMenuOpen(false);
                  }}
                  aria-label="Notifications"
                  className={`p-2 transition-colors relative rounded-full ${
                    notifOpen ? 'bg-primary/10 text-primary' : 'text-on-surface-variant hover:text-primary hover:bg-primary/5'
                  }`}
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-secondary rounded-full border-2 border-surface-bright"></span>
                </button>

                {notifOpen && (
                  <div className="absolute right-0 top-full mt-2 w-64 bg-surface-container-lowest rounded-xl shadow-2xl shadow-stone-900/10 border border-outline-variant/15 py-1.5 z-50 animate-dropdown">
                    <div className="px-4 py-3 border-b border-outline-variant/15">
                      <p className="font-bold text-sm text-on-surface">Notifications</p>
                    </div>
                    <div className="py-6 text-center text-sm text-on-surface-variant font-medium">
                      Welcome to Contract-kar!
                    </div>
                  </div>
                )}
              </div>

              {/* User Avatar with Dropdown */}
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => {
                    setUserMenuOpen(!userMenuOpen);
                    setNotifOpen(false);
                  }}
                  aria-label="Account menu"
                  className="flex items-center gap-1 p-1.5 rounded-full border-2 border-transparent hover:border-primary/20 hover:bg-primary/5 transition-all"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                    {user.profilePhoto ? (
                      <img src={user.profilePhoto} alt={user.fullName} className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-4 h-4 text-primary" />
                    )}
                  </div>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-on-surface-variant transition-transform duration-200 ${
                      userMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Dropdown Menu */}
                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-52 bg-surface-container-lowest rounded-xl shadow-2xl shadow-stone-900/10 border border-outline-variant/15 py-1.5 z-50 animate-dropdown">
                    <div className="px-4 py-3 border-b border-outline-variant/15">
                      <p className="font-bold text-sm text-on-surface truncate">{user.fullName}</p>
                      <p className="text-xs text-on-surface-variant truncate">{user.email}</p>
                    </div>
                    <Link
                      to="/settings"
                      onClick={closeMenus}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-on-surface hover:bg-surface-container-low transition-colors"
                    >
                      <User className="w-4 h-4 text-on-surface-variant" />
                      My Profile
                    </Link>
                    <hr className="border-outline-variant/15 my-1" />
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-error hover:bg-error/5 transition-colors w-full text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/auth"
                className="px-5 py-2 rounded-full border-2 border-primary text-primary font-bold text-sm hover:bg-primary/5 transition-all duration-150 active:scale-95 hover:scale-105 animate-btn-in"
                style={{ animationDelay: '0.1s' }}
              >
                Login
              </Link>
              <Link
                to="/auth"
                className="hidden sm:block px-5 py-2 rounded-full bg-primary text-on-primary font-bold text-sm shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 hover:opacity-90 transition-all duration-150 active:scale-95 animate-btn-in"
                style={{ animationDelay: '0.25s' }}
              >
                Sign Up
              </Link>
            </div>
          )}

          {/* Mobile nav toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="md:hidden p-2 rounded-full text-on-surface-variant hover:text-primary hover:bg-primary/5 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown sheet */}
      {mobileOpen && (
        <div className="md:hidden border-t border-outline-variant/15 bg-surface-bright/98 backdrop-blur-xl animate-dropdown">
          <div className="px-4 py-4 space-y-1 max-w-7xl mx-auto">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const val = e.target.search.value;
                if (val.trim()) navigate(`/browse?search=${encodeURIComponent(val)}`);
              }}
              className="flex items-center bg-surface-container-low px-4 py-2.5 rounded-full border border-outline-variant/20 mb-2"
            >
              <Search className="text-primary w-4 h-4 mr-2" />
              <input
                name="search"
                className="bg-transparent border-none focus:ring-0 font-headline italic text-sm flex-1 placeholder:text-stone-400"
                placeholder="Search kaam..."
                type="text"
              />
            </form>
            {navItems.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`block px-4 py-3 rounded-xl font-bold text-sm uppercase tracking-wider transition-colors ${
                    isActive ? 'bg-primary/10 text-primary' : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
