
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import { useTranslation } from '../hooks/useTranslation';
import { Sun, Moon, Globe, Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/projects', label: t('nav.projects') },
    { path: '/services', label: t('nav.services') },
    { path: '/contact', label: t('nav.contact') },
  ];

  const activeLinkStyle = {
    color: theme === 'light' ? '#6366f1' : '#818cf8',
    textDecoration: 'underline',
    textUnderlineOffset: '4px',
  };

  return (
    <header className="sticky top-0 z-50 bg-light-bg-primary/80 dark:bg-dark-bg-primary/80 backdrop-blur-sm shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <NavLink to="/" className="text-xl font-bold text-light-accent dark:text-dark-accent">
            MYK
          </NavLink>
          
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                style={({ isActive }) => (isActive ? activeLinkStyle : {})}
                className="hover:text-light-accent dark:hover:text-dark-accent transition-colors"
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-light-bg-secondary dark:hover:bg-dark-bg-secondary">
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <div className="relative">
                <button onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')} className="flex items-center space-x-1 p-2 rounded-full hover:bg-light-bg-secondary dark:hover:bg-dark-bg-secondary">
                    <Globe size={20} />
                    <span className="text-sm font-medium">{language.toUpperCase()}</span>
                </button>
            </div>
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-light-bg-primary dark:bg-dark-bg-primary shadow-lg pb-4">
          <nav className="flex flex-col items-center space-y-4 pt-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                 style={({ isActive }) => (isActive ? activeLinkStyle : {})}
                className="hover:text-light-accent dark:hover:text-dark-accent transition-colors text-lg"
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
