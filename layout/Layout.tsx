
import React, { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import Starfield from './Starfield';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen text-light-text-primary dark:text-dark-text-primary transition-colors duration-300">
      <Starfield />
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 z-10">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
