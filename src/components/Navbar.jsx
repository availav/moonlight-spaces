import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Menu, X, Lock, Unlock } from 'lucide-react';
import { IMAGES } from '../data/showroomData';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/collection', label: 'Collection' },
  { to: '/projects', label: 'Projects' },
  { to: '/workshop', label: 'Workshop' },
  { to: '/finishes', label: 'Finishes' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' }
];

export default function Navbar({ tradeLoggedIn, onToggleTrade, onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const isHomeTop = location.pathname === '/' && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isHomeTop
            ? 'bg-transparent border-b border-transparent'
            : 'bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#1C1B19]/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
          {/* <Link to="/" className="flex items-center gap-3" aria-label="Moonlight Spaces Home">
            <img
              src={IMAGES.logo}
              alt="Moonlight Spaces"
              className="h-11 w-auto object-contain mix-blend-multiply"
            />
          </Link> */}
          <Link
  to="/"
  className="group flex flex-col justify-center select-none text-[#1C1B19]"
  aria-label="Moonlight Spaces Home"
>
  {/* Main Editorial Serif Wordmark */}
  <span
    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
    className="text-[28px] sm:text-[32px] leading-[0.85] tracking-[-0.02em] font-normal flex items-baseline"
  >
    <span>M</span>
    <span>o</span>
    <span className="-ml-[0.14em]">o</span>
    <span>nlight</span>
  </span>

  {/* Geometric Sans Subtitle tucked underneath */}
  <span
    style={{ fontFamily: "'Montserrat', sans-serif" }}
    className="text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.34em] text-[#635E56] group-hover:text-[#9A7B4F] transition-colors mt-1 pl-[1.9em]"
  >
    Spaces
  </span>
</Link>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-xs uppercase tracking-[0.18em] py-1.5 border-b transition-colors ${
                    isActive
                      ? 'border-[#1C1B19] text-[#1C1B19] font-medium'
                      : 'border-transparent text-[#635E56] hover:text-[#1C1B19]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/collection')}
              aria-label="Search Collection"
              className="p-2 text-[#1C1B19] hover:text-[#9A7B4F] transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>
            {/* <button
              type="button"
              onClick={onToggleTrade}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#635E56] hover:text-[#1C1B19] transition-colors"
            >
              {tradeLoggedIn ? <Unlock className="w-3.5 h-3.5 text-[#9A7B4F]" /> : <Lock className="w-3.5 h-3.5" />}
              <span>{tradeLoggedIn ? 'Trade Active' : 'Trade Login'}</span>
            </button> */}
            <button
              type="button"
              onClick={() => onOpenEnquiry('Bespoke Project Consultation')}
              className="px-5 py-2.5 bg-[#1C1B19] text-[#F7F5F0] text-xs uppercase tracking-[0.18em] hover:bg-[#9A7B4F] transition-colors"
            >
              Enquire
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open Navigation Menu"
            className="lg:hidden p-2 text-[#1C1B19]"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-[#1C1B19] text-[#F7F5F0] flex flex-col justify-between p-6">
          <div className="flex items-center justify-between">
            <div className="flex flex-col leading-none">
              <span className="font-serif text-2xl tracking-[0.12em]">Moonlight</span>
              <span className="text-[9px] uppercase tracking-[0.36em] text-[#9A7B4F] mt-0.5">Spaces</span>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close Menu"
              className="p-2 text-[#F7F5F0]"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex flex-col gap-5">
            {NAV_LINKS.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `font-serif text-3xl transition-colors ${
                    isActive ? 'text-[#9A7B4F]' : 'text-[#F7F5F0] hover:text-[#9A7B4F]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex flex-col gap-3 pt-6 border-t border-white/15">
            {/* <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onToggleTrade();
              }}
              className="w-full py-3 border border-white/30 text-xs uppercase tracking-[0.18em]"
            >
              {tradeLoggedIn ? 'Trade Active (Sign Out)' : 'Trade Login'}
            </button> */}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEnquiry('Bespoke Project Consultation');
              }}
              className="w-full py-3 bg-[#9A7B4F] text-[#F7F5F0] text-xs uppercase tracking-[0.18em]"
            >
              Enquire Today
            </button>
          </div>
        </div>
      )}
    </>
  );
}
