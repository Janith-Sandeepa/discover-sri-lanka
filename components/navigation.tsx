'use client';

import { useState, useEffect } from 'react';
import { Menu, X, TreePalm as Palmtree } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Palmtree className={`h-8 w-8 ${isScrolled ? 'text-emerald-600' : 'text-white'}`} />
            <span className={`text-2xl font-bold ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
              Discover Sri Lanka
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('destinations')}
              className={`font-medium transition-colors ${
                isScrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white hover:text-emerald-300'
              }`}
            >
              Destinations
            </button>
            <button
              onClick={() => scrollToSection('experiences')}
              className={`font-medium transition-colors ${
                isScrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white hover:text-emerald-300'
              }`}
            >
              Experiences
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className={`font-medium transition-colors ${
                isScrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white hover:text-emerald-300'
              }`}
            >
              Reviews
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className={`font-medium transition-colors ${
                isScrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white hover:text-emerald-300'
              }`}
            >
              Contact
            </button>
            <Button
              onClick={() => scrollToSection('contact')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              Plan Your Trip
            </Button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={`h-6 w-6 ${isScrolled ? 'text-gray-900' : 'text-white'}`} />
            ) : (
              <Menu className={`h-6 w-6 ${isScrolled ? 'text-gray-900' : 'text-white'}`} />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-6 space-y-4">
            <button
              onClick={() => scrollToSection('destinations')}
              className="block w-full text-left font-medium text-gray-700 hover:text-emerald-600"
            >
              Destinations
            </button>
            <button
              onClick={() => scrollToSection('experiences')}
              className="block w-full text-left font-medium text-gray-700 hover:text-emerald-600"
            >
              Experiences
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="block w-full text-left font-medium text-gray-700 hover:text-emerald-600"
            >
              Reviews
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left font-medium text-gray-700 hover:text-emerald-600"
            >
              Contact
            </button>
            <Button
              onClick={() => scrollToSection('contact')}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              Plan Your Trip
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
