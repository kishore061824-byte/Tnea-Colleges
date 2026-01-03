import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import ResultCard from '../components/ResultCard';
import { ArrowLeft, Loader2, Frown } from 'lucide-react';

const Results = () => {
    const location = useLocation();
    const formData = location.state;
    const [colleges, setColleges] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!formData) return;

        const fetchResults = async () => {
            try {
                setLoading(true);
                // Add artificial delay for smooth UX if too fast
                const startTime = Date.now();

                const res = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/predict`, formData);

                const duration = Date.now() - startTime;
                if (duration < 800) {
                    await new Promise(resolve => setTimeout(resolve, 800 - duration));
                }

                setColleges(res.data);
            } catch (err) {
                console.error("Prediction Error", err);
                setError("Failed to fetch predictions. Ensure backend is running.");
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, [formData]);

    if (!formData) {
        return (
            <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white flex items-center justify-center flex-col">
                <h2 className="text-2xl mb-4 font-bold">No data found</h2>
                <Link to="/" className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium hover:underline">Go Home</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors duration-300">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
                <div className="flex items-center justify-between mb-8">
                    <Link to="/" className="flex items-center text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-white transition-colors font-medium">
                        <ArrowLeft className="w-5 h-5 mr-2" /> Back to Predictor
                    </Link>
                    <div className="text-right">
                        <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-500 bg-clip-text text-transparent">
                            Prediction Results
                        </h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                            Based on Cutoff: {formData.cutoff} | Category: {formData.category}
                        </p>
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <Loader2 className="w-12 h-12 text-blue-600 dark:text-blue-400 animate-spin mb-4" />
                        <p className="text-slate-500 dark:text-slate-400 animate-pulse font-medium">Analyzing thousands of records...</p>
                    </div>
                ) : error ? (
                    <div className="text-center py-20 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 rounded-xl border border-red-100 dark:border-red-500/20">
                        <p className="font-medium">{error}</p>
                    </div>
                ) : colleges.length === 0 ? (
                    <div className="text-center py-20">
                        <Frown className="w-16 h-16 mx-auto text-slate-400 dark:text-slate-600 mb-4" />
                        <h3 className="text-xl font-bold text-slate-700 dark:text-slate-300">No eligible colleges found</h3>
                        <p className="text-slate-500 dark:text-slate-500 mt-2">Try reducing your specific preferences or checking your cutoff.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {colleges.map((college, idx) => (
                            <ResultCard key={idx} college={college} index={idx} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Results;
