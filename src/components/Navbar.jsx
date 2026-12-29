import { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, Phone, Mail } from 'lucide-react';

const navLinks = [
  { label: "HOME", href: "/" },
  { label: "PRICING", href: "/pricing" },
  { label: "SETUP GUIDE", href: "/setup" },
  { label: "BLOG", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "CONTACT US", href: "/contact" }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled((window.scrollY || document.documentElement.scrollTop) > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'pt-4 px-4 sm:px-6' : 'pt-0 px-0'
          }`}
      >
        <AnimatePresence>
          {!scrolled && (
            <Motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="w-full bg-black/40 backdrop-blur-md border-b border-white/5"
            >
              <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-2 flex justify-end gap-6 text-xs text-gray-400">
                <a href="tel:+447307389955" className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors">
                  <Phone size={11} /> +44 7307 389955
                </a>
                <a href="mailto:luxetrade4@gmail.com" className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors">
                  <Mail size={11} /> luxetrade4@gmail.com
                </a>
              </div>
            </Motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-center w-full max-w-[1440px] mx-auto">
          <div
            className={`w-full flex items-center justify-between transition-all duration-500 overflow-hidden ${scrolled
                ? 'bg-[#07110d]/90 backdrop-blur-none md:backdrop-blur-xl border border-emerald-400/15 shadow-[0_14px_50px_rgba(0,0,0,0.55)] rounded-2xl px-5 py-3 max-w-6xl'
                : 'bg-transparent px-6 sm:px-8 lg:px-12 py-5'
              }`}
          >
            <a href="/" className="flex items-center gap-3 group relative z-50">
              <Motion.div
                whileHover={{ scale: 1.05 }}
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)] group-hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] transition-all"
              >
                <ShoppingBag size={20} className="text-white" />
              </Motion.div>
              <div className="leading-tight">
                <span className="block text-white font-black text-sm tracking-[0.08em]">SOPHIA</span>
                <span className="block text-emerald-400 text-[8px] font-bold tracking-[0.28em] uppercase">Store • 4K • 8K</span>
              </div>
            </a>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs text-gray-300 hover:text-white font-bold tracking-wider relative group uppercase"
                >
                  {link.label}
                  <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-emerald-500 group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}

              <Motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/pricing"
                className="bg-lime-400 text-[#07110d] font-black text-xs uppercase tracking-wider px-6 py-3 rounded-xl shadow-[0_8px_26px_rgba(163,230,53,0.18)] hover:bg-lime-300 transition-all"
              >
                Get Started
              </Motion.a>
            </div>

            <button
              className="md:hidden relative z-50 p-2 text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              <AnimatePresence mode="wait">
                {mobileMenuOpen ? (
                  <Motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                    <X size={24} />
                  </Motion.div>
                ) : (
                  <Motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                    <Menu size={24} />
                  </Motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <Motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-none md:backdrop-blur-2xl flex flex-col justify-center items-center md:hidden"
          >
            <div className="flex flex-col items-center gap-8 w-full px-8">
              {navLinks.map((link) => (
                <Motion.a
                  key={link.label}
                  whileHover={{ scale: 1.1 }}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-black text-gray-300 hover:text-white uppercase tracking-widest"
                >
                  {link.label}
                </Motion.a>
              ))}
              <Motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-6 w-full text-center bg-lime-400 text-[#07110d] font-black text-lg uppercase tracking-widest px-8 py-4 rounded-xl"
              >
                Get Started
              </Motion.a>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
