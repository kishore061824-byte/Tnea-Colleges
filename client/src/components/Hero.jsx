import React from 'react';
import { motion } from 'framer-motion';


const Hero = () => {
    return (
        <div className="relative pt-40 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-[85vh] flex items-center justify-center">
            {/* Background Blobs */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[10%] w-[500px] h-[500px] bg-blue-100 dark:bg-blue-900/20 rounded-full blur-[100px] opacity-60" />
                <div className="absolute bottom-[-10%] left-[10%] w-[500px] h-[500px] bg-violet-100 dark:bg-violet-900/20 rounded-full blur-[100px] opacity-60" />
            </div>

            <div className="relative z-10 max-w-5xl mx-auto text-center">
                {/* Pill Label */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 px-4 py-2 rounded-full mb-8 border border-blue-100 dark:border-blue-800"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    <span className="text-sm font-semibold tracking-wide uppercase">Find Your Perfect College</span>
                </motion.div>

                <motion.h1
                    className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 text-slate-900 dark:text-white font-display leading-tight"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                >
                    Discover Your <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400">
                        Future University
                    </span>
                </motion.h1>

                <motion.p
                    className="mt-6 text-xl md:text-2xl text-slate-500 dark:text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    Search through thousands of colleges and universities in Tamil Nadu. Find the perfect institution that matches your dreams and aspirations.
                </motion.p>

                {/* Search Bar UI */}


                {/* Tags */}
                <motion.div
                    className="mt-10 flex flex-wrap justify-center gap-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    {['Top 100 NIRF', 'Government Aided', 'Anna University', 'Autonomous'].map((tag, i) => (
                        <span key={i} className="px-4 py-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-blue-600 dark:text-blue-400 shadow-sm hover:shadow-md cursor-default transition-all">
                            {tag}
                        </span>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;
