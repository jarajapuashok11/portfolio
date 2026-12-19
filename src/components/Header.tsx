
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const linksLeft = [
  { to: '/', label: 'HOME' },
  { to: '/portfolio', label: 'PORTFOLIO' },
];

const linksRight = [
  { to: '/about', label: 'ABOUT' },
  { to: '/contact', label: 'CONTACT' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const dark = location.pathname !== '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const solid = scrolled || dark || open;

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[11px] tracking-[0.18em] transition-opacity hover:opacity-100 ${
      isActive ? 'opacity-100' : 'opacity-70'
    }`;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
      solid
        ? 'bg-paper/95 text-ink backdrop-blur-sm border-b border-line'
        : 'text-white'
    }`}>

      <div className="mx-auto grid max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-6 py-4 md:px-12">

        {/* LEFT NAVIGATION */}
        <nav className="hidden md:flex items-center gap-10">
          {linksLeft.map(link => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* CENTRE LOGO IMAGE */}
        <Link to="/" className="justify-self-center" aria-label="Home">
          <img
  src="/eg-logo.png"
  alt="EG Monogram Logo"
  className="h-14 w-auto object-contain"
/>
        </Link>

        {/* RIGHT NAVIGATION */}
        <nav className="hidden md:flex items-center justify-end gap-10">
          {linksRight.map(link => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* MOBILE MENU */}
        <button
          className="justify-self-end md:hidden"
          onClick={() => setOpen(v => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-paper text-ink md:hidden"
          >
            <div className="flex flex-col gap-6 px-6 py-8">
              {[...linksLeft, ...linksRight].map(link => (
                <NavLink key={link.to} to={link.to} className="text-sm tracking-widest">
                  {link.label}
                </NavLink>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
