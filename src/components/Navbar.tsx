import { useState } from 'react';

interface NavbarProps {
  onNavigateToOverview?: () => void;
}

const Navbar = ({ onNavigateToOverview }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 backdrop-blur-md bg-background-dark/80 border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-primary flex items-center justify-center rounded group-hover:bg-white transition-colors duration-300">
              <span className="material-icons-round text-background-dark text-2xl">construction</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl text-white tracking-wide uppercase leading-none">Labs</span>
              <span className="text-xs text-primary font-medium tracking-widest uppercase leading-none">Metal Works</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {['Services', 'Projects', 'About', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-white hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium"
                >
                  {item}
                </a>
              ))}
              <button
                onClick={onNavigateToOverview}
                className="text-white hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium cursor-pointer"
              >
                Labs Work Overview
              </button>
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href="#"
              className="bg-primary text-background-dark px-6 py-2.5 rounded hover:bg-white hover:text-background-dark transition-all duration-300 font-bold text-sm uppercase tracking-wide"
            >
              Request Quote
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-primary hover:text-white hover:bg-white/10 focus:outline-none"
              onClick={() => setIsOpen(!isOpen)}
            >
              <span className="sr-only">Open main menu</span>
              <span className="material-icons-round">{isOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background-dark border-b border-primary/20">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {['Services', 'Projects', 'About', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-white hover:text-primary block px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <button
                onClick={() => {
                  setIsOpen(false);
                  onNavigateToOverview?.();
                }}
                className="text-white hover:text-primary block px-3 py-2 rounded-md text-base font-medium w-full text-left cursor-pointer"
              >
                Labs Work Overview
            </button>
            <a
              href="#"
              className="bg-primary text-background-dark block px-3 py-2 rounded-md text-base font-bold uppercase tracking-wide mt-4 text-center"
              onClick={() => setIsOpen(false)}
            >
              Request Quote
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
