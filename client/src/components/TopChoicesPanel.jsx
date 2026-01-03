import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { MapPin, Award, TrendingUp, X, Filter, ChevronRight } from 'lucide-react';
import './Logo.css'; // Ensure we have access to styles if needed

const TopChoicesPanel = ({ isOpen, onClose }) => {
    const [colleges, setColleges] = useState([]);
    const [filteredColleges, setFilteredColleges] = useState([]);
    const [loading, setLoading] = useState(false);
    const [activeFilter, setActiveFilter] = useState('All');
    const navigate = useNavigate();

    useEffect(() => {
        if (isOpen) {
            fetchTopColleges();
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
            // Reset filter when closed
            setTimeout(() => setActiveFilter('All'), 500);
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    useEffect(() => {
        filterColleges();
    }, [activeFilter, colleges]);

    const fetchTopColleges = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/top-colleges`);
            setColleges(res.data);
            setFilteredColleges(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const filterColleges = () => {
        let result = [...colleges];
        if (activeFilter === 'Above 190') {
            result = result.filter(c => c.cutoff >= 190);
        } else if (activeFilter === 'Above 185') {
            result = result.filter(c => c.cutoff >= 185);
        } else if (activeFilter === 'Top NIRF') {
            // Filter out invalid ranks (999) then sort
            result = result
                .filter(c => c.nirfRank && c.nirfRank < 200)
                .sort((a, b) => a.nirfRank - b.nirfRank);
        }
        setFilteredColleges(result);
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.05,
                duration: 0.4,
                ease: "easeOut"
            }
        })
    };

    const handleCardClick = (code) => {
        onClose();
        navigate(`/college/${code}`);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                    />

                    {/* Sliding Panel */}
                    <motion.div
                        initial={{ y: '-100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '-100%' }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="fixed top-0 left-0 w-full bg-white dark:bg-slate-900 z-50 shadow-2xl overflow-hidden max-h-[85vh] flex flex-col rounded-b-3xl border-b border-slate-200 dark:border-slate-800"
                    >
                        {/* Header */}
                        <div className="px-6 py-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-white/50 dark:bg-slate-900/50 backdrop-blur-md sticky top-0 z-10">
                            <div>
                                <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center gap-2">
                                    <Award className="w-6 h-6 text-blue-600" />
                                    Top Choices
                                </h2>
                                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                                    Curated list of high-performing institutions based on cutoff marks
                                </p>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            >
                                <X className="w-6 h-6 text-slate-500" />
                            </button>
                        </div>

                        {/* Filters */}
                        <div className="px-6 py-4 flex flex-wrap gap-2 items-center bg-slate-50/50 dark:bg-slate-900/50">
                            <Filter className="w-4 h-4 text-slate-400 mr-2" />
                            {['All', 'Above 190', 'Above 185', 'Top NIRF'].map((filter) => (
                                <button
                                    key={filter}
                                    onClick={() => setActiveFilter(filter)}
                                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === filter
                                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500'
                                        }`}
                                >
                                    {filter}
                                </button>
                            ))}
                        </div>

                        {/* Content Area */}
                        <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
                            {loading ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                                        <div key={i} className="h-64 bg-slate-100 dark:bg-slate-800 rounded-2xl animate-pulse" />
                                    ))}
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pb-12">
                                    {filteredColleges.map((college, idx) => (
                                        <motion.div
                                            key={`${college.code}-${idx}`}
                                            custom={idx}
                                            variants={cardVariants}
                                            initial="hidden"
                                            animate="visible"
                                            onClick={() => handleCardClick(college.code)}
                                            whileHover={{
                                                scale: 1.03,
                                                y: -5,
                                                boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)"
                                            }}
                                            className={`relative group bg-white dark:bg-slate-800 rounded-2xl border transition-all duration-300 overflow-hidden cursor-pointer
                                                ${college.isHighDemand
                                                    ? 'border-blue-200 dark:border-blue-900/50 hover:border-blue-500 dark:hover:border-blue-400 ring-1 ring-blue-100 dark:ring-blue-900/30'
                                                    : 'border-slate-200 dark:border-slate-700 hover:border-purple-400 dark:hover:border-purple-400'
                                                }`}
                                        >
                                            {/* decorative gradient blob */}
                                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/0 rounded-bl-full -mr-8 -mt-8 pointer-events-none" />

                                            <div className="p-5 h-full flex flex-col">
                                                <div className="flex justify-between items-start mb-3">
                                                    <div className="flex flex-col">
                                                        <span className="text-xs font-bold text-slate-400 tracking-wider">
                                                            Code: {college.code}
                                                        </span>
                                                        {college.isHighDemand && (
                                                            <span className="mt-1 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400 animate-pulse">
                                                                <TrendingUp className="w-3 h-3 mr-1" /> High Demand
                                                            </span>
                                                        )}
                                                    </div>
                                                    {college.nirfRank < 999 && (
                                                        <div className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded-lg flex items-center text-xs font-semibold text-slate-700 dark:text-slate-300">
                                                            <Award className="w-3 h-3 mr-1 text-amber-500" />
                                                            NIRF #{college.nirfRank}
                                                        </div>
                                                    )}
                                                </div>

                                                <h3 className="font-bold text-lg text-slate-900 dark:text-white leading-tight mb-2 line-clamp-2">
                                                    {college.name}
                                                </h3>

                                                <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mb-4">
                                                    <MapPin className="w-4 h-4 mr-1 stroke-[1.5]" />
                                                    <span className="truncate">{college.district}</span>
                                                </div>

                                                <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
                                                    <div>
                                                        <span className="text-xs text-slate-400 block mb-0.5">Cutoff</span>
                                                        <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                                                            {college.cutoff}
                                                        </span>
                                                    </div>
                                                    <button className="p-2 rounded-full bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                                        <ChevronRight className="w-5 h-5" />
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}

                                    {filteredColleges.length === 0 && (
                                        <div className="col-span-full text-center py-12 text-slate-500">
                                            No colleges match the selected filter.
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default TopChoicesPanel;
