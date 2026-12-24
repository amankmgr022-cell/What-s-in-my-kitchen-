import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import type { PageId } from '../types/recipe';

const PAGE_PATHS: Record<Exclude<PageId, 'detail'>, string> = {
  home: '/',
  popular: '/popular',
  recipes: '/recipes',
  find: '/find',
  favourites: '/favourites',
  about: '/about',
};

interface NavbarProps {
  activePage: PageId;
  isHome: boolean;
  onNavigate?: (page: PageId) => void;
  favouritesCount: number;
}

export default function Navbar({ activePage, isHome, favouritesCount }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems: Array<{ id: Exclude<PageId, 'detail'>; label: string; to: string; meta?: string }> = [
    { id: 'home', label: 'Home', to: PAGE_PATHS.home },
    { id: 'popular', label: 'Popular Recipes', to: PAGE_PATHS.popular },
    { id: 'recipes', label: 'Recipes', to: PAGE_PATHS.recipes },
    { id: 'find', label: 'Find Recipes', to: PAGE_PATHS.find },
    {
      id: 'favourites',
      label: 'Favourites',
      to: PAGE_PATHS.favourites,
      meta: favouritesCount > 0 ? String(favouritesCount) : undefined,
    },
    { id: 'about', label: 'About', to: PAGE_PATHS.about },
  ];

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`z-40 w-full transition-colors ${
          isHome
            ? 'fixed top-0 left-0 right-0 bg-transparent pointer-events-none'
            : 'sticky top-0 bg-[#FAF8F3]/95 backdrop-blur-md border-b border-[#E4DFD3]'
        }`}
      >
        <div
          className={`mx-auto px-4 sm:px-6 h-16 flex items-center justify-start ${
            isHome ? 'max-w-none' : 'max-w-6xl'
          }`}
        >
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`pointer-events-auto inline-flex items-center justify-center w-11 h-11 rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86F2C] focus-visible:ring-offset-2 ${
              isHome
                ? 'bg-[#1E2421]/75 hover:bg-[#1E2421]/90 border-white/25 text-white backdrop-blur-md shadow-sm'
                : 'bg-white hover:bg-[#F2EFE6] border-[#E4DFD3] text-[#1E2421]'
            }`}
            aria-expanded={menuOpen}
            aria-controls="site-menu-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Site navigation">
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close menu backdrop"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity"
          />

          {/* Left-anchored navigation drawer */}
          <nav
            id="site-menu-drawer"
            className="relative z-10 w-72 max-w-[82vw] h-full bg-[#FAF8F3] border-r border-[#E4DFD3] shadow-2xl flex flex-col"
            aria-label="Main navigation"
          >
            <div className="h-16 px-4 sm:px-6 flex items-center justify-between border-b border-[#E4DFD3]">
              <span className="text-sm font-semibold tracking-tight text-[#525F58]">Menu</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E4DFD3] bg-white text-[#1E2421] hover:bg-[#F2EFE6] transition-colors"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <Link
                    key={item.id}
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-left text-base font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-[#E6F4EB] text-[#2D8A4E]'
                        : 'text-[#1E2421] hover:bg-[#F2EFE6]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.meta && (
                      <span className="text-xs font-semibold text-[#525F58] tabular-nums">
                        {item.meta}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>

            <div className="p-4 border-t border-[#E4DFD3]">
              <Link
                to="/find"
                onClick={() => setMenuOpen(false)}
                className="block w-full text-center px-4 py-3 text-sm font-semibold text-white bg-[#E86F2C] hover:bg-[#C9581A] rounded-lg transition-colors whitespace-nowrap"
              >
                Start Cooking
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
