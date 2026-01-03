import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, BookOpen, Layers, Users as UsersIcon, ChevronDown, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CustomDropdown = ({ label, icon: Icon, options, selected, onChange, placeholder, isMulti = false, featuredOptions = [] }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [showAll, setShowAll] = useState(false);
    const dropdownRef = useRef(null);

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (value) => {
        if (isMulti) {
            if (selected.includes(value)) {
                onChange(selected.filter(item => item !== value));
            } else {
                onChange([...selected, value]);
            }
        } else {
            onChange(value);
            setIsOpen(false);
        }
    };

    const handleSelectAll = () => {
        if (selected.length === options.length) {
            onChange([]);
        } else {
            onChange(options);
        }
    };

    // Determine display options
    const displayOptions = showAll || featuredOptions.length === 0 ? options : options.filter(o => featuredOptions.includes(o));
    // If we are showing limited options, we might need to sort or ensure the other options are available on "Show More"
    // Actually, simpler logic:
    // If featuredOptions exists and !showAll, show featured.
    // Else show all.
    const visibleOptions = (featuredOptions.length > 0 && !showAll)
        ? options.filter(o => featuredOptions.includes(o))
        : options;

    return (
        <div className="space-y-3" ref={dropdownRef}>
            <label className="text-slate-700 dark:text-slate-300 text-sm font-semibold flex items-center gap-2">
                <Icon className="w-4 h-4 text-blue-500" /> {label}
            </label>
            <div className="relative">
                <div
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white cursor-pointer flex items-center justify-between font-medium min-h-[50px]"
                >
                    <span className="truncate">
                        {selected.length > 0
                            ? (Array.isArray(selected) ? `${selected.length} selected` : selected)
                            : <span className="text-slate-400">{placeholder}</span>
                        }
                    </span>
                    <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </div>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="absolute z-50 w-full mt-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl max-h-80 overflow-y-auto"
                        >
                            {isMulti && (
                                <div className="p-2 border-b border-slate-100 dark:border-slate-700 sticky top-0 bg-white dark:bg-slate-800 z-10">
                                    <button
                                        type="button"
                                        onClick={handleSelectAll}
                                        className="text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 px-2 py-1 w-full text-left"
                                    >
                                        {selected.length === options.length ? 'Deselect All' : 'Select All'}
                                    </button>
                                </div>
                            )}

                            <div className="p-2">
                                {visibleOptions.map((option) => (
                                    <div
                                        key={option}
                                        onClick={() => handleSelect(option)}
                                        className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-colors ${(Array.isArray(selected) ? selected.includes(option) : selected === option)
                                            ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                                            }`}
                                    >
                                        <span className="text-sm font-medium">{option}</span>
                                        {(Array.isArray(selected) ? selected.includes(option) : selected === option) && (
                                            <Check className="w-4 h-4" />
                                        )}
                                    </div>
                                ))}

                                {featuredOptions.length > 0 && !showAll && (
                                    <button
                                        type="button"
                                        onClick={(e) => { e.stopPropagation(); setShowAll(true); }}
                                        className="w-full text-center text-xs font-semibold text-slate-500 hover:text-blue-600 py-2 mt-1 border-t border-slate-100 dark:border-slate-700"
                                    >
                                        Show All Branches ({options.length})
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            {isMulti && selected.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                    {selected.slice(0, 3).map(item => (
                        <span key={item} className="px-2 py-1 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs rounded-md font-medium">
                            {item}
                        </span>
                    ))}
                    {selected.length > 3 && (
                        <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs rounded-md font-medium">
                            +{selected.length - 3} more
                        </span>
                    )}
                </div>
            )}
        </div>
    );
};

const PredictorForm = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        cutoff: '',
        category: 'OC',
        preferredBranch: [],
        preferredDistrict: [],
    });

    const [options, setOptions] = useState({
        branches: [],
        districts: [],
        categories: ['OC', 'BC', 'MBC', 'SC', 'ST', 'BCM', 'SCA']
    });

    // Default top branches to show first
    const TOP_BRANCHES = [
        'COMPUTER SCIENCE AND ENGINEERING',
        'INFORMATION TECHNOLOGY',
        'ELECTRONICS AND COMMUNICATION ENGINEERING',
        'ARTIFICIAL INTELLIGENCE AND DATA SCIENCE',
        'MECHANICAL ENGINEERING',
        'ELECTRICAL AND ELECTRONICS ENGINEERING'
    ];

    // Default districts if API returns empty/TBD
    const DEFAULT_DISTRICTS = [
        'Chennai', 'Coimbatore', 'Kancheepuram', 'Tiruvallur', 'Tiruchirappalli', 'Madurai', 'Salem', 'Namakkal', 'Erode'
    ];

    useEffect(() => {
        const fetchOptions = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/filters`);

                // Process districts - if mostly TBD, use defaults
                let districts = res.data.districts || [];
                const validDistricts = districts.filter(d => d && d !== 'TBD' && d !== 'NaN');
                if (validDistricts.length < 5) {
                    districts = [...new Set([...validDistricts, ...DEFAULT_DISTRICTS])].sort();
                } else {
                    districts = validDistricts.sort();
                }

                setOptions(prev => ({
                    ...prev,
                    branches: res.data.branches || [],
                    districts: districts,
                    categories: res.data.categories.length ? res.data.categories : prev.categories
                }));
            } catch (err) {
                console.error("Failed to fetch filters", err);
                // Fallback
                setOptions(prev => ({ ...prev, districts: DEFAULT_DISTRICTS }));
            }
        };
        fetchOptions();
    }, []);

    const handleChange = (name, value) => {
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/results', { state: formData });
    };

    return (
        <section className="py-24 bg-slate-50 dark:bg-slate-900 relative">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-violet-500/5 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-bold text-slate-900 dark:text-white mb-4 font-display"
                    >
                        Find Your Perfect Match
                    </motion.h2>
                    <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        Enter your cutoff marks and preferences to get AI-driven college predictions tailored to your profile.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    <motion.div
                        className="bg-white dark:bg-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl border border-slate-100 dark:border-slate-700"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Cutoff Input */}
                                <div className="space-y-3">
                                    <label className="text-slate-700 dark:text-slate-300 text-sm font-semibold flex items-center gap-2">
                                        <Layers className="w-4 h-4 text-blue-500" /> Cutoff Marks
                                    </label>
                                    <input
                                        type="number"
                                        name="cutoff"
                                        step="0.01"
                                        max="200"
                                        required
                                        placeholder="e.g. 195.5"
                                        value={formData.cutoff}
                                        onChange={(e) => handleChange('cutoff', e.target.value)}
                                        className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-5 py-3.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder:text-slate-400 outline-none font-medium"
                                    />
                                </div>

                                {/* Category Select - Single */}
                                <CustomDropdown
                                    label="Category"
                                    icon={UsersIcon}
                                    placeholder="Select Category"
                                    options={options.categories}
                                    selected={formData.category}
                                    onChange={(val) => handleChange('category', val)}
                                    isMulti={false}
                                />

                                {/* Branch Preference - Multi */}
                                <CustomDropdown
                                    label="Preferred Branch (Optional)"
                                    icon={BookOpen}
                                    placeholder="Select Branches"
                                    options={options.branches}
                                    selected={formData.preferredBranch}
                                    onChange={(val) => handleChange('preferredBranch', val)}
                                    isMulti={true}
                                    featuredOptions={TOP_BRANCHES}
                                />

                                {/* District Preference - Multi */}
                                <CustomDropdown
                                    label="Preferred District (Optional)"
                                    icon={MapPin}
                                    placeholder="Select Districts"
                                    options={options.districts}
                                    selected={formData.preferredDistrict}
                                    onChange={(val) => handleChange('preferredDistrict', val)}
                                    isMulti={true}
                                />
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02, translateY: -2 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                className="w-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white font-bold py-5 rounded-2xl shadow-xl shadow-blue-500/30 transition-all flex items-center justify-center gap-3 text-lg"
                            >
                                <Search className="w-6 h-6" />
                                <span>Predict My Colleges</span>
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default PredictorForm;
