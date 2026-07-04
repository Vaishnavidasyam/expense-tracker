import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import MobileDrawer from './MobileDrawer';
import { cn } from '../lib/utils';

const AppLayout: React.FC = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarCollapsed(!isSidebarCollapsed);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary transition-colors duration-500">
      {/* Sidebar for Desktop */}
      <div className="hidden lg:block">
        <Sidebar isCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar} />
      </div>

      {/* Mobile Drawer */}
      <MobileDrawer isOpen={isMobileMenuOpen} toggleMenu={toggleMobileMenu} />

      {/* Main Content */}
      <div 
        className={cn(
          "flex flex-col min-h-screen transition-all duration-300 ease-in-out",
          isSidebarCollapsed ? "lg:pl-20" : "lg:pl-[280px]"
        )}
      >
        <Navbar 
          toggleMobileMenu={toggleMobileMenu} 
        />
        
        <main className="flex-1 overflow-x-hidden">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-10 page-transition">
            <Outlet />
          </div>
        </main>

        {/* Decorative background elements - optimized for dark mode visibility */}
        <div className="fixed top-0 right-0 -z-10 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="fixed bottom-0 left-0 -z-10 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[140px] pointer-events-none" />
      </div>
    </div>
  );
};

export default AppLayout;
