import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { MapPin, Building2, Trophy, Star, ShieldCheck, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const CollegeDetails = () => {
    const { code } = useParams();
    const { currentUser } = useAuth();

    const [college, setCollege] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    // Review Form State
    const [rating, setRating] = useState(5);
    const [title, setTitle] = useState('');
    const [reviewContent, setReviewContent] = useState('');
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [collegeRes, reviewsRes] = await Promise.all([
                    axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/colleges/${code}`),
                    axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/reviews/${code}`)
                ]);
                setCollege(collegeRes.data);
                setReviews(reviewsRes.data);
            } catch (err) {
                console.error("Failed to fetch data", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [code]);

    const handleSubmitReview = async (e) => {
        e.preventDefault();
        if (!currentUser) return alert("Please sign in to write a review");

        setSubmitting(true);
        try {
            const newReview = {
                userId: currentUser.uid,
                userName: currentUser.displayName,
                userImage: currentUser.photoURL,
                collegeId: code,
                rating,
                title,
                content: reviewContent,
                verified: true
            };

            const res = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/reviews`, newReview);
            setReviews([res.data, ...reviews]);
            setTitle('');
            setReviewContent('');
            setRating(5);
        } catch (err) {
            console.error("Submit error", err);
            alert(err.response?.data?.msg || "Failed to submit review");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white">Loading...</div>;
    if (!college) return <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white">College Not Found</div>;

    const averageRating = reviews.length > 0
        ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
        : "N/A";

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors duration-300">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
                {/* College Header */}
                <div className="glass p-8 rounded-3xl mb-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-10">
                        <Building2 className="w-64 h-64 text-slate-900 dark:text-white" />
                    </div>

                    <div className="relative z-10">
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full text-xs font-bold uppercase tracking-wider">
                                        Code: {college.code}
                                    </span>
                                    <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                                        <Trophy className="w-3 h-3" /> Tier {college.tier}
                                    </span>
                                </div>
                                <h1 className="text-3xl md:text-4xl font-bold mb-4 font-display">{college.name}</h1>
                                <div className="flex items-center text-slate-600 dark:text-slate-400 gap-6">
                                    <div className="flex items-center gap-2">
                                        <MapPin className="w-5 h-5 text-red-500" />
                                        <span>{college.district}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                                        <span className="font-bold text-slate-900 dark:text-white">{averageRating}</span>
                                        <span className="text-sm">({reviews.length} reviews)</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Info & Stats */}
                    <div className="space-y-8">
                        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
                            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-green-500" /> Verification Status
                            </h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                                This institution is verified by TNEA and approved by AICTE.
                            </p>
                            <div className="space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">NIRF Rank</span>
                                    <span className="font-semibold">{college.nirfRank || 'N/A'}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Est. Year</span>
                                    <span className="font-semibold">N/A</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Reviews */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Review Input */}
                        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
                            <h3 className="text-xl font-bold mb-6">Student Reviews</h3>

                            {currentUser ? (
                                <form onSubmit={handleSubmitReview} className="space-y-4">
                                    <div className="flex items-center gap-4 mb-4">
                                        <img src={currentUser.photoURL} alt="" className="w-10 h-10 rounded-full" />
                                        <div>
                                            <p className="font-semibold text-sm">{currentUser.displayName}</p>
                                            <p className="text-xs text-slate-500">Verified Student</p>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Rating</label>
                                        <div className="flex gap-1">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <button
                                                    key={star}
                                                    type="button"
                                                    onClick={() => setRating(star)}
                                                    className={`transition-transform hover:scale-110 ${rating >= star ? 'text-yellow-400' : 'text-slate-300 dark:text-slate-600'}`}
                                                >
                                                    <Star className="w-6 h-6 fill-current" />
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <input
                                            type="text"
                                            value={title}
                                            onChange={(e) => setTitle(e.target.value)}
                                            placeholder="Review Headline (e.g. Great Campus, but strict rules)"
                                            required
                                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 mb-3 outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                                        />
                                        <textarea
                                            value={reviewContent}
                                            onChange={(e) => setReviewContent(e.target.value)}
                                            placeholder="Share your detailed experience regarding academics, placements, and infrastructure..."
                                            required
                                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4 min-h-[100px] outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="btn-primary disabled:opacity-50"
                                    >
                                        {submitting ? 'Posting...' : 'Post Verified Review'}
                                    </button>
                                </form>
                            ) : (
                                <div className="text-center py-8 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
                                    <p className="text-slate-600 dark:text-slate-400 mb-4">Sign in to share your experience</p>
                                    <p className="text-sm text-slate-500">Only verified users can post reviews to ensure authenticity.</p>
                                </div>
                            )}
                        </div>

                        {/* Review List */}
                        <div className="space-y-4">
                            {reviews.map((review) => (
                                <motion.div
                                    key={review._id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-3">
                                            <img src={review.userImage || "https://ui-avatars.com/api/?name=" + review.userName} alt="" className="w-10 h-10 rounded-full" />
                                            <div>
                                                <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                                    {review.userName}
                                                    {review.verified && <ShieldCheck className="w-4 h-4 text-blue-500" />}
                                                </h4>
                                                <div className="flex items-center gap-2 text-xs text-slate-500">
                                                    <span>{new Date(review.createdAt).toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex text-yellow-500">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-slate-300 dark:text-slate-600'}`} />
                                            ))}
                                        </div>
                                    </div>

                                    {review.title && (
                                        <h5 className="font-bold text-lg mb-2 text-slate-800 dark:text-slate-100">{review.title}</h5>
                                    )}

                                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                                        {review.content}
                                    </p>
                                </motion.div>
                            ))}

                            {reviews.length === 0 && (
                                <div className="text-center py-12 text-slate-500 dark:text-slate-400">
                                    No reviews yet. Be the first to share your thoughts!
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CollegeDetails;
