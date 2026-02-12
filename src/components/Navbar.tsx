import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = ['Services', 'Portfolio', 'Process', 'About'];

  return (
    <header className="fixed w-full z-50 bg-black/95 backdrop-blur-md border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <span className="material-icons-round text-primary text-3xl">precision_manufacturing</span>
            <span className="font-bold text-2xl tracking-tight text-white">
              LABS<span className="text-primary">.</span>WORKS
            </span>
          </div>

          <nav className="hidden md:flex space-x-8">
            {links.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-300 hover:text-primary transition-colors text-sm uppercase tracking-wider font-medium"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
            <a
              href="#contact"
              className="bg-primary hover:bg-yellow-400 text-black px-6 py-2.5 rounded font-bold text-sm uppercase tracking-wide transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(242,208,13,0.3)]"
            >
              Get a Quote
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-300 hover:text-primary hover:bg-white/10 focus:outline-none"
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
            {links.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-300 hover:text-primary block px-3 py-2 rounded-md text-base font-medium uppercase tracking-wider"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-primary text-black block px-3 py-2 rounded-md text-base font-bold uppercase tracking-wide mt-4 text-center shadow-[0_0_15px_rgba(242,208,13,0.3)]"
              onClick={() => setIsOpen(false)}
            >
              Get a Quote
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
