import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Menu, X } from 'lucide-react';

const Navigation = ({ currentSection, setCurrentSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = ['Home', 'About', 'Mission', 'Impact', 'Contact'];

  const scrollToSection = (section) => {
    setCurrentSection(section);
    setIsOpen(false);
  };

  return (
    <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-2 cursor-pointer"
          onClick={() => scrollToSection('Home')}
        >
          <Heart className="w-8 h-8 text-rose-500" />
          <span className="text-2xl font-bold">Hope Foundation</span>
        </motion.div>

        <div className="hidden md:flex space-x-8">
          {navItems.map(item => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className={`font-medium ${
                currentSection === item ? 'text-rose-500' : 'text-gray-700'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <button
          onClick={() => scrollToSection('Donate')}
          className="hidden md:block bg-rose-500 text-white px-6 py-2 rounded-full"
        >
          Donate Now
        </button>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>
    </nav>
  );
};

export default Navigation;
