import React, { useEffect, useState } from 'react';
import { Menu, X, Heart, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
interface NavbarProps {
  isDark: boolean;
  toggleDark: () => void;
}
export function Navbar({ isDark, toggleDark }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navLinks = [
  {
    name: 'Home',
    href: '#hero'
  },
  {
    name: 'About',
    href: '#about'
  },
  {
    name: 'Skills',
    href: '#skills'
  },
  {
    name: 'Experience',
    href: '#experience'
  },
  {
    name: 'Education',
    href: '#education'
  },
  {
    name: 'Contact',
    href: '#contact'
  }];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm dark:shadow-slate-800 py-3' : 'bg-transparent py-5'}`}>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="bg-pink-100 dark:bg-pink-900/30 p-2 rounded-full group-hover:bg-pink-200 dark:group-hover:bg-pink-900/50 transition-colors">
              <Heart className="w-5 h-5 text-pink-500 fill-pink-500 dark:text-pink-400 dark:fill-pink-400" />
            </div>
            <span className="font-bold text-xl text-gray-800 dark:text-slate-100 tracking-tight transition-colors">
              BIN <span className="text-pink-500 dark:text-pink-400">Lyka</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) =>
            <a
              key={link.name}
              href={link.href}
              className="text-gray-600 dark:text-slate-300 hover:text-pink-500 dark:hover:text-pink-400 font-medium transition-colors text-sm uppercase tracking-wide">

                {link.name}
              </a>
            )}

            <button
              onClick={toggleDark}
              className="p-2 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-300 hover:bg-pink-100 dark:hover:bg-slate-700 hover:text-pink-500 dark:hover:text-pink-400 transition-all duration-300 focus:outline-none"
              aria-label="Toggle Dark Mode">

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={isDark ? 'moon' : 'sun'}
                  initial={{
                    y: -20,
                    opacity: 0
                  }}
                  animate={{
                    y: 0,
                    opacity: 1
                  }}
                  exit={{
                    y: 20,
                    opacity: 0
                  }}
                  transition={{
                    duration: 0.2
                  }}>

                  {isDark ? <Moon size={18} /> : <Sun size={18} />}
                </motion.div>
              </AnimatePresence>
            </button>

            <a
              href="#contact"
              className="px-5 py-2 bg-pink-500 text-white rounded-full font-medium text-sm hover:bg-pink-600 dark:hover:bg-pink-600 transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-200">

              Hire Me
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleDark}
              className="p-2 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-300">

              {isDark ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 dark:text-slate-300 hover:text-pink-500 dark:hover:text-pink-400 p-2"
              aria-label="Toggle menu">

              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen &&
        <motion.div
          initial={{
            opacity: 0,
            height: 0
          }}
          animate={{
            opacity: 1,
            height: 'auto'
          }}
          exit={{
            opacity: 0,
            height: 0
          }}
          className="md:hidden bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 overflow-hidden">

            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) =>
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-base font-medium text-gray-600 dark:text-slate-300 hover:text-pink-500 dark:hover:text-pink-400 hover:bg-pink-50 dark:hover:bg-slate-800 rounded-lg transition-colors">

                  {link.name}
                </a>
            )}
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </nav>);

}