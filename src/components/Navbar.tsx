import { useEffect, useState, type MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { BrandStoryModal } from './BrandStoryModal';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const [brandStoryOpen, setBrandStoryOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleLogoClick = () => {
    setMobileOpen(false);
    setBrandStoryOpen(true);
  };

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleContactClick = (e?: MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      e?.preventDefault();
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else if (!e) {
      navigate('/#contact');
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'bg-[#080808]/95 backdrop-blur-md border-b border-[#242424]'
            : 'bg-gradient-to-b from-[#080808]/85 to-transparent border-b border-transparent'
        }`}
      >
        {/* Top reading progress hairline */}
        <motion.div
          className="h-[2px] bg-[#E63946] origin-left"
          style={{ scaleX }}
          aria-hidden="true"
        />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-18 sm:h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            type="button"
            onClick={handleLogoClick}
            className="flex items-center gap-2.5 group shrink-0 cursor-pointer"
            aria-label="Open Antidote brand story"
          >
            {!logoFailed ? (
              <img
                src={siteConfig.media.markWhiteSrc}
                alt=""
                aria-hidden="true"
                onError={() => setLogoFailed(true)}
                className="h-12 w-12 sm:h-16 sm:w-16 object-contain transition-opacity group-hover:opacity-90"
              />
            ) : (
              <span className="h-12 w-12 sm:h-16 sm:w-16 border border-[#242424] bg-[#151515] text-[#F5F2EC] font-display font-bold text-lg flex items-center justify-center">
                A
              </span>
            )}
            <span className="text-left leading-none">
              <span className="block font-display text-base sm:text-lg font-bold tracking-[0.12em] text-[#F5F2EC]">
                ANTIDOTE
              </span>
              <span className="block mt-1 font-mono text-[8px] sm:text-[9px] tracking-[0.24em] text-[#858585] group-hover:text-[#E63946] transition-colors">
                ENTERTAINMENT
              </span>
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-7" aria-label="Primary">
            {siteConfig.navigation.map((item) => {
              const isActive =
                item.path === '/'
                  ? location.pathname === '/' && location.hash !== '#contact'
                  : item.path === '/#contact'
                  ? location.pathname === '/' && location.hash === '#contact'
                  : location.pathname.startsWith(item.path);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={
                    item.path === '/#contact'
                      ? handleContactClick
                      : () => setMobileOpen(false)
                  }
                  className={`font-mono text-xs uppercase tracking-[0.16em] transition-colors relative py-1 ${
                    isActive ? 'text-[#F5F2EC]' : 'text-[#858585] hover:text-[#F5F2EC]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#E63946]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link
              to="/#contact"
              onClick={handleContactClick}
              className="hidden sm:inline-flex items-center gap-2 bg-[#E63946] hover:bg-[#c92a37] text-[#F5F2EC] font-mono text-xs uppercase tracking-[0.15em] px-4 py-2.5 transition-colors"
            >
              LET&apos;S COLLABORATE
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="xl:hidden p-2.5 border border-[#242424] bg-[#151515]/80 text-[#F5F2EC] hover:border-[#E63946] transition-colors cursor-pointer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-0 z-30 bg-[#080808] pt-24 pb-8 px-6 flex flex-col justify-between overflow-y-auto xl:hidden"
          >
            <nav className="flex flex-col border-t border-[#242424]" aria-label="Mobile navigation">
              {siteConfig.navigation.map((item, idx) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx }}
                >
                  <Link
                    to={item.path}
                    onClick={
                      item.path === '/#contact'
                        ? handleContactClick
                        : () => setMobileOpen(false)
                    }
                    className="flex items-center justify-between py-4 border-b border-[#242424] text-left group"
                  >
                    <span className="font-display text-3xl uppercase tracking-tight text-[#F5F2EC] group-hover:text-[#E63946] transition-colors">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-[#858585] group-hover:text-[#E63946]">
                      0{idx + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="pt-8 space-y-5">
              <Link
                to="/#contact"
                onClick={handleContactClick}
                className="w-full flex items-center justify-center gap-2 bg-[#E63946] text-[#F5F2EC] font-mono text-xs uppercase tracking-[0.18em] py-4"
              >
                LET&apos;S COLLABORATE <ArrowUpRight className="w-4 h-4" />
              </Link>
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#858585]">
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F5F2EC] hover:text-[#E63946]"
                >
                  <MessageCircle className="w-4 h-4 text-[#E63946]" /> WhatsApp
                </a>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F5F2EC] hover:text-[#E63946]"
                >
                  <Instagram className="w-4 h-4" /> {siteConfig.instagramHandle}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BrandStoryModal open={brandStoryOpen} onClose={() => setBrandStoryOpen(false)} />
    </>
  );
}
