import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { MOTOR_PRODUCTS } from '../../constants';
import { useTranslation } from '../../contexts/LanguageContext';
import { Logo } from './Logo';

type NavItem = { name: string; path: string; productsDropdown?: boolean };

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { t } = useTranslation();

  const NAV_LINKS: NavItem[] = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.products'), path: '/products', productsDropdown: true },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  const linkIsActive = (path: string) => {
    if (path === '/products') {
      return location.pathname === '/products' || location.pathname.startsWith('/products/');
    }
    return location.pathname === path;
  };

  const navLinkClass = (path: string) =>
    `text-[11px] normal-case tracking-[0.2em] font-semibold transition-colors hover:text-noee-blue ${
      linkIsActive(path) ? 'text-noee-slate-900 underline underline-offset-8' : 'text-noee-slate-400'
    }`;

  const goHomeTop = () => {
    setIsOpen(false);
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group" onClick={goHomeTop}>
          <Logo className="h-8 w-auto text-noee-slate-900" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) =>
            link.productsDropdown ? (
              <div key={link.path} className="group relative">
                <Link to={link.path} className={`${navLinkClass(link.path)} inline-flex items-center gap-1`}>
                  {link.name}
                </Link>
                <div
                  className="pointer-events-none invisible absolute left-1/2 top-full z-[60] min-w-[11rem] -translate-x-1/2 pt-3 opacity-0 transition-[opacity,visibility] duration-200 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100"
                  role="menu"
                  aria-label={t('nav.products')}
                >
                  <div className="rounded-sm border border-noee-slate-100 bg-white py-1.5 shadow-lg shadow-noee-slate-900/8 ring-1 ring-black/[0.03]">
                    {MOTOR_PRODUCTS.map((motor) => (
                      <Link
                        key={motor.id}
                        to={`/products/${motor.slug}`}
                        role="menuitem"
                        className="block px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-noee-slate-600 transition-colors hover:bg-noee-slate-50 hover:text-noee-blue"
                      >
                        {motor.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link key={link.path} to={link.path} className={navLinkClass(link.path)}>
                {link.name}
              </Link>
            ),
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-noee-ink/5 p-6 space-y-4"
        >
          {NAV_LINKS.map((link) => (
            <div key={link.path}>
              <Link
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block text-sm normal-case tracking-wide font-medium"
              >
                {link.name}
              </Link>
              {link.productsDropdown && (
                <div className="mt-2 space-y-1 border-l-2 border-noee-slate-100 pl-3">
                  {MOTOR_PRODUCTS.map((motor) => (
                    <Link
                      key={motor.id}
                      to={`/products/${motor.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="block py-1 text-xs font-semibold tracking-wide text-noee-slate-500 hover:text-noee-blue"
                    >
                      {motor.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
