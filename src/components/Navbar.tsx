import { useState, useEffect, useCallback, memo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import Logo from './Logo';
import { useLanguage } from '../context/LanguageContext';

// Memoize contact buttons to prevent unnecessary re-renders
const ContactButtons = memo(() => (
  <div className="container mx-auto px-4 sm:px-6 flex flex-row justify-center sm:justify-end items-center space-x-4 sm:space-x-8">
    {['+380971350010', '+380991350010'].map((phone) => (
      <a 
        key={phone}
        href={`tel:${phone}`} 
        className="flex items-center hover:text-blue-200 transition-colors text-sm sm:text-lg font-bold group bg-blue-900/80 backdrop-blur-sm px-3 py-1 rounded-lg shadow-lg"
      >
        <div className="bg-blue-500 rounded-full p-1 mr-2 group-hover:bg-blue-400 transition-colors">
          <Phone className="w-3 h-3 sm:w-4 sm:h-4" />
        </div>
        <span className="hover:underline tracking-wider">{phone.slice(3, 6)}-{phone.slice(6, 9)}-{phone.slice(9)}</span>
      </a>
    ))}
  </div>
));

ContactButtons.displayName = 'ContactButtons';

// Memoize navigation links
const NavLinks = memo(({ onClose }: { onClose?: () => void }) => {
  const { content, toggleLanguage } = useLanguage();
  const location = useLocation();

  const scrollToSection = useCallback((sectionId: string) => {
    onClose?.();
    
    if (location.pathname !== '/') {
      window.location.href = `/#${sectionId}`;
      return;
    }

    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  }, [location.pathname, onClose]);

  return (
    <>
      <button 
        onClick={() => scrollToSection('services')} 
        className="hover:text-blue-200 transition duration-300 w-full text-left md:text-center whitespace-nowrap"
      >
        {content.nav.services}
      </button>
      <button 
        onClick={() => scrollToSection('prices')} 
        className="hover:text-blue-200 transition duration-300 w-full text-left md:text-center whitespace-nowrap"
      >
        {content.nav.prices}
      </button>
      <Link to="/about" className="hover:text-blue-200 transition duration-300 w-full text-left md:text-center whitespace-nowrap" onClick={onClose}>
        {content.nav.about}
      </Link>
      <Link to="/faq" className="hover:text-blue-200 transition duration-300 w-full text-left md:text-center whitespace-nowrap" onClick={onClose}>
        {content.nav.faq}
      </Link>
      <Link to="/contact" className="hover:text-blue-200 transition duration-300 w-full text-left md:text-center whitespace-nowrap" onClick={onClose}>
        {content.nav.contacts}
      </Link>
      <button 
        onClick={() => {
          toggleLanguage();
          onClose?.();
        }}
        className="hover:text-blue-200 transition duration-300 border border-white/30 w-8 h-8 flex items-center justify-center rounded md:w-auto md:h-auto md:px-2 whitespace-nowrap"
      >
        {content.nav.language}
      </button>
    </>
  );
});

NavLinks.displayName = 'NavLinks';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const sectionId = hash.replace('#', '');
      const element = document.getElementById(sectionId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen(prev => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  return (
    <>
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-1 shadow-lg">
        <ContactButtons />
      </div>

      <nav className="relative container mx-auto px-4 sm:px-6 py-1.5">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center">
            <Logo className="hover:opacity-80 transition-opacity" />
          </Link>

          <button
            onClick={toggleMenu}
            className="md:hidden p-1.5 rounded-lg hover:bg-blue-700 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          <div className="hidden md:flex items-center space-x-6">
            <NavLinks />
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-gradient-to-r from-blue-600 to-blue-800 shadow-lg py-3 px-6 z-50">
            <div className="flex flex-col space-y-4">
              <NavLinks onClose={closeMenu} />
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default memo(Navbar);