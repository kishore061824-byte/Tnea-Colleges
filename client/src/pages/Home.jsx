import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import CollegeTiers from '../components/CollegeTiers';
import Testimonials from '../components/Testimonials';

import PredictorForm from '../components/PredictorForm';

const Home = () => {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
            <Navbar />
            <main>
                <Hero />
                <Features />
                <CollegeTiers />
                <Testimonials />

                <PredictorForm />
            </main>

            {/* Simple Footer */}
            <footer className="py-8 text-center text-slate-500 dark:text-slate-400 text-sm border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
                <p>© 2025 UniGuide Ai. All rights reserved </p>
            </footer>
        </div>
    );
};

export default Home;
