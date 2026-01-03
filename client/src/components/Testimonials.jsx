import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, MessageSquare, Quote, PenTool } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const PLATFORM_ID = 'uni-guide-platform';

const Testimonials = () => {
    const { currentUser } = useAuth();
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);

    // Form State
    const [rating, setRating] = useState(5);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchReviews();
    }, []);

    const fetchReviews = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/reviews/${PLATFORM_ID}`);
            setReviews(res.data);
        } catch (err) {
            console.error("Failed to fetch platform reviews", err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!currentUser) return alert("Please sign in to write a review");

        setSubmitting(true);
        try {
            const newReview = {
                userId: currentUser.uid,
                userName: currentUser.displayName,
                userImage: currentUser.photoURL,
                collegeId: PLATFORM_ID,
                rating,
                title,
                content,
                verified: true
            };

            const res = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/reviews`, newReview);
            setReviews([res.data, ...reviews]);
            setShowForm(false);
            setTitle('');
            setContent('');
            setRating(5);
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.msg || "Failed to submit review");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section className="py-24 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4 font-display">
                            What Students Say About Us
                        </h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
                            Real feedback from verified users of UniGuide Ai.
                        </p>

                        {!showForm ? (
                            <button
                                onClick={() => currentUser ? setShowForm(true) : alert("Please Sign In first!")}
                                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold transition-all"
                            >
                                <PenTool className="w-4 h-4" /> Write a Review
                            </button>
                        ) : (
                            <motion.form
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                onSubmit={handleSubmit}
                                className="bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl max-w-lg mx-auto text-left shadow-xl border border-slate-200 dark:border-slate-700"
                            >
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">Rate your experience</h3>
                                    <button type="button" onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-600">Cancel</button>
                                </div>

                                <div className="flex gap-2 mb-4 justify-center">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setRating(star)}
                                            className={`transform transition-transform hover:scale-110 ${rating >= star ? 'text-yellow-400' : 'text-slate-300'}`}
                                        >
                                            <Star className="w-8 h-8 fill-current" />
                                        </button>
                                    ))}
                                </div>

                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="Headline (e.g. Accurate Predictions!)"
                                    required
                                    className="w-full mb-3 px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
                                />

                                <textarea
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    placeholder="Tell us what you liked..."
                                    required
                                    className="w-full mb-4 px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
                                />

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="w-full btn-primary py-3 rounded-xl"
                                >
                                    {submitting ? 'Submitting...' : 'Submit Feedback'}
                                </button>
                            </motion.form>
                        )}
                    </motion.div>
                </div>

                {loading ? (
                    <div className="text-center text-slate-500">Loading verified reviews...</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {reviews.length > 0 ? reviews.map((testimonial, idx) => (
                            <motion.div
                                key={testimonial._id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-slate-50 dark:bg-slate-800 p-8 rounded-2xl relative"
                            >
                                <Quote className="absolute top-8 right-8 w-8 h-8 text-blue-100 dark:text-slate-700" />

                                <div className="flex gap-1 mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                                        />
                                    ))}
                                </div>

                                {testimonial.title && <h4 className="font-bold text-lg mb-2 text-slate-900 dark:text-white">{testimonial.title}</h4>}

                                <p className="text-slate-700 dark:text-slate-300 mb-6 italic leading-relaxed line-clamp-4">
                                    "{testimonial.content}"
                                </p>

                                <div className="flex items-center gap-4">
                                    <img src={testimonial.userImage || `https://ui-avatars.com/api/?name=${testimonial.userName}`} alt={testimonial.userName} className="w-12 h-12 rounded-full" />
                                    <div>
                                        <h4 className="font-bold text-slate-900 dark:text-white capitalize">{testimonial.userName}</h4>
                                        <p className="text-xs text-slate-500">Verified User</p>
                                    </div>
                                </div>
                            </motion.div>
                        )) : (
                            <div className="col-span-3 text-center py-10 text-slate-500">
                                No reviews yet. Be the first to review us!
                            </div>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Testimonials;
