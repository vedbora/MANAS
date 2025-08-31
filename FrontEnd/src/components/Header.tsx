import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { Globe, User, Settings, LogOut, Menu, X, Contrast, Type } from 'lucide-react';

const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { user, logout, isAuthenticated } = useAuth();
  const { highContrast, fontSize, toggleHighContrast, setFontSize } = useAccessibility();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsUserMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-lg border-b border-blue-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
              <span className="text-white font-bold text-xl">M</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent group-hover:from-purple-600 group-hover:to-pink-600 transition-all duration-300">MANAS</span>
              <span className="text-xs text-gray-500 -mt-1">Mental Health Platform</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">{t('home')}</Link>
            <Link to="/chat" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">{t('chat')}</Link>
            <Link to="/booking" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">{t('booking')}</Link>
            <Link to="/resources" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">{t('resources')}</Link>
            <Link to="/forum" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">{t('forum')}</Link>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Accessibility Controls */}
            <div className="hidden md:flex items-center space-x-2">
              <button
                onClick={toggleHighContrast}
                className={`p-2 rounded-lg transition-colors ${highContrast ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                title="Toggle High Contrast"
              >
                <Contrast size={18} />
              </button>
              <div className="relative group">
                <button className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors">
                  <Type size={18} />
                </button>
                <div className="absolute right-0 top-12 bg-white shadow-lg rounded-lg p-2 hidden group-hover:block">
                  <button
                    onClick={() => setFontSize('small')}
                    className={`block w-full text-left px-3 py-2 text-sm ${fontSize === 'small' ? 'bg-blue-100' : 'hover:bg-gray-100'}`}
                  >
                    Small
                  </button>
                  <button
                    onClick={() => setFontSize('medium')}
                    className={`block w-full text-left px-3 py-2 text-sm ${fontSize === 'medium' ? 'bg-blue-100' : 'hover:bg-gray-100'}`}
                  >
                    Medium
                  </button>
                  <button
                    onClick={() => setFontSize('large')}
                    className={`block w-full text-left px-3 py-2 text-sm ${fontSize === 'large' ? 'bg-blue-100' : 'hover:bg-gray-100'}`}
                  >
                    Large
                  </button>
                </div>
              </div>
            </div>

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
                className="flex items-center space-x-1 px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
              >
                <Globe size={18} />
                <span className="text-sm font-medium">{language === 'en' ? 'हिन्दी' : 'English'}</span>
              </button>
            </div>

            {/* User Menu */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <img
                    src={user?.avatar}
                    alt={user?.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="hidden md:block text-sm font-medium text-gray-700">{user?.name}</span>
                </button>
                {isUserMenuOpen && (
                  <div className="absolute right-0 top-12 w-48 bg-white shadow-lg rounded-lg py-2 border">
                    <Link
                      to="/profile"
                      className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <User size={16} />
                      <span>{t('profile')}</span>
                    </Link>
                    {user?.role === 'admin' && (
                      <Link
                        to="/admin"
                        className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <Settings size={16} />
                        <span>{t('admin')}</span>
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-2 w-full px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut size={16} />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                {t('login')}
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="space-y-2">
              <Link
                to="/"
                className="block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('home')}
              </Link>
              <Link
                to="/chat"
                className="block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('chat')}
              </Link>
              <Link
                to="/booking"
                className="block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('booking')}
              </Link>
              <Link
                to="/resources"
                className="block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('resources')}
              </Link>
              <Link
                to="/forum"
                className="block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('forum')}
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;