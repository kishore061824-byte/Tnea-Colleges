import React from 'react';
import { motion } from 'framer-motion';
import { Award, TrendingUp, BookOpen, CheckCircle, Zap, Globe } from 'lucide-react';

const tiers = [
    {
        id: 1,
        title: 'Tier 1',
        subtitle: 'Elite Institutions',
        description: 'Tier 1 colleges are institutions ranked within the Top 100 NIRF Engineering Rankings, known for academic excellence, strong placements, national reputation, and high cutoff scores.',
        accent: 'from-amber-400 to-orange-600',
        border: 'border-amber-500/30',
        shadow: 'shadow-amber-500/10',
        bg: 'bg-amber-500/5',
        icon: <Award className="w-6 h-6 text-amber-500" />,
        badge: 'Top 100 NIRF',
        reasons: [
            'Top 100 NIRF ranking',
            'Excellent placements & alumni network',
            'High research output',
            'Very high cutoff marks'
        ]
    },
    {
        id: 2,
        title: 'Tier 2',
        subtitle: 'Strong & Reputed',
        description: 'Tier 2 colleges include institutions ranked between NIRF 101–250 or top state-level colleges with consistent academic and placement performance.',
        accent: 'from-blue-400 to-emerald-500',
        border: 'border-blue-500/30',
        shadow: 'shadow-blue-500/10',
        bg: 'bg-blue-500/5',
        icon: <Globe className="w-6 h-6 text-blue-500" />,
        badge: 'State Preferred',
        reasons: [
            'Strong regional reputation',
            'Good placement consistency',
            'Moderate to high cutoffs',
            'Solid infrastructure & faculty'
        ]
    },
    {
        id: 3,
        title: 'Tier 3',
        subtitle: 'Developing & Opportunity',
        description: 'Tier 3 colleges are non-NIRF ranked institutions that provide foundational engineering education where student skill development plays a key role in career growth.',
        accent: 'from-slate-400 to-gray-600',
        border: 'border-slate-500/30',
        shadow: 'shadow-slate-500/10',
        bg: 'bg-slate-500/5',
        icon: <TrendingUp className="w-6 h-6 text-slate-500" />,
        badge: 'Skill-Focused',
        reasons: [
            'Lower cutoff range',
            'Skill-driven outcomes',
            'Limited national exposure',
            'Growing infrastructure'
        ]
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: {
            duration: 0.5,
            ease: "easeOut"
        }
    },
    hover: {
        y: -8,
        scale: 1.03,
        transition: {
            duration: 0.3,
            ease: "easeInOut"
        }
    }
};

const CollegeTiers = () => {
    return (
        <section id="tiers" className="py-20 bg-slate-50 dark:bg-slate-950 relative overflow-hidden transition-colors duration-300">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/5 dark:bg-emerald-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-slate-500 dark:from-white dark:to-slate-400 font-display">
                            College Classification
                        </h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400">
                            Understanding the tier system helps you make informed decisions about your future.
                        </p>
                    </motion.div>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {tiers.map((tier) => (
                        <motion.div
                            key={tier.id}
                            variants={cardVariants}
                            whileHover="hover"
                            className={`relative rounded-2xl p-8 backdrop-blur-sm border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 hover:shadow-2xl transition-all duration-300 group`}
                        >
                            <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${tier.accent} rounded-t-2xl`} />

                            <div className="flex items-center justify-between mb-6">
                                <div className={`p-3 rounded-xl bg-slate-100 dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700`}>
                                    {tier.icon}
                                </div>
                                <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300`}>
                                    {tier.badge}
                                </span>
                            </div>

                            <h3 className="text-2xl font-bold mb-1 text-slate-900 dark:text-white uppercase tracking-tight">
                                {tier.title}
                            </h3>
                            <p className={`text-sm font-semibold mb-4 bg-clip-text text-transparent bg-gradient-to-r ${tier.accent}`}>
                                {tier.subtitle}
                            </p>

                            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed text-sm">
                                {tier.description}
                            </p>

                            <div className="space-y-3">
                                {tier.reasons.map((reason, idx) => (
                                    <motion.div
                                        key={idx}
                                        className="flex items-start space-x-3"
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.1 * idx }}
                                    >
                                        <CheckCircle className={`w-4 h-4 mt-1 flex-shrink-0 ${tier.id === 1 ? 'text-amber-500' :
                                            tier.id === 2 ? 'text-emerald-500' : 'text-slate-400'
                                            }`} />
                                        <span className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                                            {reason}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Glow effect on hover */}
                            <motion.div
                                className={`absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 pointer-events-none transition-opacity duration-300`}
                                style={{
                                    boxShadow: `inset 0 0 20px 0px rgba(var(--tw-gradient-to), 0.1)`
                                }}
                            />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default CollegeTiers;
