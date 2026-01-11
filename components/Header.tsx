import React, { useState, useEffect } from 'react';
import { Menu, X, Rocket, ChevronDown } from 'lucide-react';
import Button from './Button';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSubmenu = (name: string) => {
    if (activeSubmenu === name) {
      setActiveSubmenu(null);
    } else {
      setActiveSubmenu(name);
    }
  };

  const navLinks = [
    { 
      name: 'Services', 
      href: '#',
      submenu: [
        { name: 'Online Presence', href: '#online-presence' },
        { name: 'AI & Productivity', href: '#ai-productivity' }
      ]
    },
    { name: 'Why Us', href: '#testimonials' }, // Pointing to testimonials as social proof or could be a features section
    { name: 'AI Audit', href: '#ai-tool' },
  ];

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    setActiveSubmenu(null);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-white/90 backdrop-blur-sm py-4 md:bg-transparent md:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className={`p-2 rounded-lg mr-3 transition-colors ${isScrolled ? 'bg-accent text-white' : 'bg-accent text-white md:bg-white md:text-accent'}`}>
              <Rocket className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className={`text-xl font-heading font-bold leading-none tracking-tight ${isScrolled ? 'text-primary' : 'text-primary md:text-white'}`}>
                NEXT LEVEL
              </span>
              <span className={`text-xs font-semibold tracking-widest uppercase ${isScrolled ? 'text-secondary' : 'text-slate-500 md:text-slate-200'}`}>
                Local Business
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                <a 
                  href={link.href}
                  className={`flex items-center text-sm font-semibold transition-colors hover:text-accent cursor-pointer ${
                    isScrolled ? 'text-secondary' : 'text-slate-200'
                  }`}
                  onClick={(e) => {
                    if(link.submenu) e.preventDefault();
                    else handleLinkClick(link.href);
                  }}
                >
                  {link.name}
                  {link.submenu && <ChevronDown className="ml-1 w-4 h-4" />}
                </a>

                {/* Desktop Dropdown */}
                {link.submenu && (
                  <div className="absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left">
                    <div className="py-1" role="menu" aria-orientation="vertical">
                      {link.submenu.map((subItem) => (
                        <a
                          key={subItem.name}
                          href={subItem.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleLinkClick(subItem.href);
                          }}
                          className="block px-4 py-3 text-sm text-gray-700 hover:bg-slate-50 hover:text-accent transition-colors"
                          role="menuitem"
                        >
                          {subItem.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <Button variant={isScrolled ? "primary" : "accent"} className="px-6 py-2 text-sm" onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}>
              Get Started
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-md ${isScrolled ? 'text-primary' : 'text-primary'}`}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 py-4 px-4 flex flex-col max-h-[80vh] overflow-y-auto">
          {navLinks.map((link) => (
            <div key={link.name} className="py-2 border-b border-slate-50 last:border-0">
              <div 
                className="flex justify-between items-center text-lg font-medium text-secondary hover:text-accent py-2 cursor-pointer"
                onClick={() => link.submenu ? toggleSubmenu(link.name) : handleLinkClick(link.href)}
              >
                {link.name}
                {link.submenu && (
                  <ChevronDown className={`w-5 h-5 transition-transform ${activeSubmenu === link.name ? 'rotate-180' : ''}`} />
                )}
              </div>
              
              {/* Mobile Submenu */}
              {link.submenu && activeSubmenu === link.name && (
                <div className="pl-4 mt-1 space-y-2 bg-slate-50 rounded-lg p-3">
                  {link.submenu.map((subItem) => (
                    <a
                      key={subItem.name}
                      href={subItem.href}
                      onClick={(e) => {
                         e.preventDefault();
                         handleLinkClick(subItem.href);
                      }}
                      className="block text-base text-slate-600 hover:text-accent py-1"
                    >
                      {subItem.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="pt-4">
            <Button variant="primary" fullWidth onClick={() => { setMobileMenuOpen(false); document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'}); }}>
              Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;