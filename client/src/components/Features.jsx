import React from 'react';
import { motion } from 'framer-motion';
import { Search, BarChart2, MessageSquare, MapPin, Book, Star } from 'lucide-react';

const features = [
    {
        icon: <Search className="w-6 h-6 text-blue-500" />,
        title: "Advanced Search",
        description: "Filter colleges by location, ranking, size, and programs",
        bg: "bg-blue-50 dark:bg-blue-900/20"
    },
    {
        icon: <BarChart2 className="w-6 h-6 text-violet-500" />,
        title: "Rankings & Stats",
        description: "Access comprehensive data on college performance and outcomes",
        bg: "bg-violet-50 dark:bg-violet-900/20"
    },
    {
        icon: <MessageSquare className="w-6 h-6 text-blue-500" />,
        title: "Student Reviews",
        description: "Read authentic reviews from current and past students",
        bg: "bg-blue-50 dark:bg-blue-900/20"
    },
    {
        icon: <MapPin className="w-6 h-6 text-violet-500" />,
        title: "Location Finder",
        description: "Explore colleges in your preferred regions",
        bg: "bg-violet-50 dark:bg-violet-900/20"
    },
    {
        icon: <Book className="w-6 h-6 text-blue-500" />,
        title: "Program Directory",
        description: "Browse thousands of academic programs and majors",
        bg: "bg-blue-50 dark:bg-blue-900/20"
    },
    {
        icon: <Star className="w-6 h-6 text-violet-500" />,
        title: "Personalized Lists",
        description: "Save and compare your favorite colleges",
        bg: "bg-violet-50 dark:bg-violet-900/20"
    }
];

const Features = () => {
    return (
        <section id="features" className="py-20 bg-slate-50 dark:bg-slate-900">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400 font-display mb-4"
                    >
                        Why Choose CollegeFinder?
                    </motion.h2>
                    <p className="text-slate-600 dark:text-slate-400">
                        Everything you need to make the right college choice
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300"
                        >
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${feature.bg}`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
