import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Building2, Trophy, ArrowRight, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

const ResultCard = ({ college, index }) => {
    const { name, code, branch, category, cutoff, tier, subTier, district, chance } = college;

    const getChanceColor = (c) => {
        switch (c) {
            case 'High': return 'bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-300 border border-green-200 dark:border-green-500/30';
            case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-500/20 dark:text-yellow-300 border border-yellow-200 dark:border-yellow-500/30';
            case 'Low': return 'bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-300 border border-red-200 dark:border-red-500/30';
            default: return 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300';
        }
    };

    const getTierColor = (t) => {
        // Tier 1 logic
        if (t == '1') return 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-500/10 border-purple-100 dark:border-purple-500/20';
        if (t == '2') return 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 border-blue-100 dark:border-blue-500/20';
        return 'text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-500/10 border-slate-100 dark:border-slate-500/20';
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="group relative overflow-hidden rounded-2xl p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
        >
            <div className="absolute top-0 right-0 p-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getChanceColor(chance)}`}>
                    {chance} Chance
                </span>
            </div>

            <div className="flex flex-col h-full justify-between">
                <div>
                    <div className="flex items-center space-x-2 mb-3">
                        <span className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400 px-2 py-1 bg-slate-100 dark:bg-slate-700/50 rounded border border-slate-200 dark:border-slate-700">Code: {code}</span>
                        <span className={`text-xs font-bold px-2 py-1 rounded border flex items-center gap-1 ${getTierColor(tier)}`}>
                            <Trophy className="w-3 h-3" /> Tier {tier} {subTier ? `(${subTier})` : ''}
                        </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                        {name}
                    </h3>

                    <div className="flex items-center text-slate-500 dark:text-slate-400 text-sm mb-4">
                        <MapPin className="w-3.5 h-3.5 mr-1" /> {district}
                    </div>

                    <div className="p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg border border-slate-100 dark:border-slate-700/50 mb-4">
                        <div className="flex items-center gap-2">
                            <Building2 className="w-4 h-4 text-violet-500 dark:text-violet-400" />
                            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 leading-snug line-clamp-2">{branch}</span>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-700 pt-4 mt-auto">
                    <div className="flex items-end justify-between mb-4">
                        <div className='text-sm text-slate-500 dark:text-slate-400 font-medium'>
                            Category: <span className="text-slate-900 dark:text-white font-bold">{category}</span>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mb-0.5">Cutoff</p>
                            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 font-mono tracking-tight">{cutoff.toFixed(2)}</div>
                        </div>
                    </div>

                    <Link
                        to={`/college/${code}`}
                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-white font-semibold text-sm hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:text-blue-600 dark:hover:text-blue-400 transition-all group/btn"
                    >
                        <MessageSquare className="w-4 h-4" /> View Reviews & Details
                        <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

export default ResultCard;
