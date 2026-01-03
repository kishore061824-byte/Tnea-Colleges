import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, User, Menu, X, Rocket, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import TopChoicesPanel from './TopChoicesPanel';
import './Logo.css';

const Navbar = () => {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isDark, setIsDark] = useState(false);
    const [isTopChoicesOpen, setIsTopChoicesOpen] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);


    // Handle Scroll Effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Handle Theme Toggle
    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    const toggleTheme = () => setIsDark(!isDark);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMobileMenuOpen(false);
        }
    };

    const handleLoginClick = () => {
        navigate('/login');
        setIsMobileMenuOpen(false);
    };

    const handleLogout = async () => {
        try {
            await logout();
            setShowUserMenu(false);
            setIsMobileMenuOpen(false);
        } catch (error) {
            console.error("Logout failed", error);
        }
    };

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass shadow-md py-3' : 'bg-transparent py-5'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="uni-logo">
                            <div className="uni-logo-cap-top"></div>
                            <div className="uni-logo-cap-body"></div>
                            <div className="uni-logo-pen"></div>
                            <div className="uni-logo-book">
                                <div className="uni-logo-book-left"></div>
                                <div className="uni-logo-book-right"></div>
                            </div>
                        </div>
                        <span className="text-xl font-bold text-slate-900 dark:text-white font-display tracking-tight">
                            UniGuide Ai
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <button
                            onClick={() => setIsTopChoicesOpen(true)}
                            className="text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-white font-medium transition-colors flex items-center gap-1"
                        >
                            <span className="relative flex h-2 w-2 mr-1">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                            </span>
                            Top Choices
                        </button>
                        <button onClick={() => scrollToSection('features')} className="text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-white font-medium transition-colors">
                            Features
                        </button>
                        <button onClick={() => scrollToSection('tiers')} className="text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-white font-medium transition-colors">
                            Colleges
                        </button>

                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
                        >
                            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>

                        {currentUser ? (
                            <div className="relative">
                                <button
                                    onClick={() => setShowUserMenu(!showUserMenu)}
                                    className="flex items-center space-x-2 focus:outline-none"
                                >
                                    <img
                                        src={currentUser.photoURL || `https://ui-avatars.com/api/?name=${currentUser.displayName}`}
                                        alt="Profile"
                                        className="w-9 h-9 rounded-full border-2 border-slate-200 dark:border-slate-700"
                                    />
                                </button>

                                <AnimatePresence>
                                    {showUserMenu && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 py-1"
                                        >
                                            <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700">
                                                <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{currentUser.displayName}</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{currentUser.email}</p>
                                            </div>
                                            <button
                                                onClick={handleLogout}
                                                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 flex items-center"
                                            >
                                                <LogOut className="w-4 h-4 mr-2" /> Sign Out
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            <button
                                onClick={handleLoginClick}
                                className="btn-primary flex items-center gap-2"
                            >
                                <User className="w-4 h-4" />
                                Sign In
                            </button>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center space-x-4">
                        <button
                            onClick={() => setIsTopChoicesOpen(true)}
                            className="p-2 text-blue-600 font-bold"
                        >
                            Top
                        </button>
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
                        >
                            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-slate-900 dark:text-white"
                        >
                            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 overflow-hidden"
                    >
                        <div className="px-4 py-4 space-y-4 flex flex-col">
                            {currentUser && (
                                <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-gray-800">
                                    <img
                                        src={currentUser.photoURL || `https://ui-avatars.com/api/?name=${currentUser.displayName}`}
                                        alt="Profile"
                                        className="w-10 h-10 rounded-full"
                                    />
                                    <div>
                                        <p className="font-semibold text-slate-900 dark:text-white">{currentUser.displayName}</p>
                                        <p className="text-xs text-slate-500">{currentUser.email}</p>
                                    </div>
                                </div>
                            )}

                            <button onClick={() => { setIsTopChoicesOpen(true); setIsMobileMenuOpen(false); }} className="text-blue-600 font-bold text-left flex items-center gap-2">
                                Top Choices
                            </button>
                            <button onClick={() => scrollToSection('features')} className="text-slate-600 dark:text-slate-300 font-medium text-left">Features</button>
                            <button onClick={() => scrollToSection('tiers')} className="text-slate-600 dark:text-slate-300 font-medium text-left">Colleges</button>

                            {currentUser ? (
                                <button
                                    onClick={handleLogout}
                                    className="btn-primary w-full text-center bg-red-500 hover:bg-red-600"
                                >
                                    Sign Out
                                </button>
                            ) : (
                                <button
                                    onClick={handleLoginClick}
                                    className="btn-primary w-full text-center flex items-center justify-center gap-2"
                                >
                                    <User className="w-4 h-4" />
                                    Sign In / Sign Up
                                </button>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <TopChoicesPanel isOpen={isTopChoicesOpen} onClose={() => setIsTopChoicesOpen(false)} />
        </nav>
    );
};

// Icons not imported in the original file but used in my rewrite. Adding them to imports or inline
import { BookOpen, Moon, Sun } from 'lucide-react'; // Ensure these are imported

export default Navbar;
