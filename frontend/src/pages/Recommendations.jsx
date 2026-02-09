import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const Recommendations = () => {
    const { user } = useAuth();
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [profileCompletion, setProfileCompletion] = useState(0);

    const fetchRecommendations = useCallback(async () => {
        try {
            const response = await api.get('/scholarships/recommendations');
            setRecommendations(response.data.data);
            setProfileCompletion(response.data.profileCompletion);
            setLoading(false);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to fetch recommendations');
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchRecommendations();
    }, [fetchRecommendations]);

    const saveScholarship = async (scholarshipId) => {
        try {
            await api.post(`/users/save-scholarship/${scholarshipId}`);
            alert('Scholarship saved successfully!');
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to save scholarship');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary-600 mx-auto mb-4"></div>
                    <p className="text-gray-600 dark:text-gray-300">Finding your perfect scholarships...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-amber-500/10 dark:bg-amber-500/20 border-l-4 border-amber-500 p-6 rounded">
                        <h3 className="text-lg font-semibold text-amber-800 dark:text-amber-300 mb-2">{error}</h3>
                        {profileCompletion < 50 && (
                            <p className="text-amber-700 dark:text-amber-200 mb-4">
                                Your profile is only {profileCompletion}% complete. Please complete at least 50% of your profile to get personalized recommendations.
                            </p>
                        )}
                        <Link to="/profile" className="btn-primary inline-block">
                            Complete Profile
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gradient mb-2 dark:text-gray-100">Your Personalized Recommendations</h1>
                    <p className="text-gray-600 dark:text-gray-300">Based on your profile, here are the scholarships that match you best</p>
                </div>

                {recommendations.length === 0 ? (
                    <div className="card text-center py-12">
                        <p className="text-gray-600 dark:text-gray-300 text-lg mb-4">No recommendations found matching your profile.</p>
                        <Link to="/scholarships" className="btn-primary">
                            Browse All Scholarships
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6">
                        {recommendations.map((scholarship, index) => (
                            <div key={scholarship._id} className="card-gradient hover:scale-[1.02] transition-transform animate-slide-up" style={{ animationDelay: `${index * 0.05}s` }}>
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100">{scholarship.name}</h3>
                                            <span className={`badge ${scholarship.matchScore >= 80 ? 'badge-success' : scholarship.matchScore >= 60 ? 'badge-primary' : 'badge-warning'}`}>
                                                {scholarship.matchScore}% Match
                                            </span>
                                        </div>
                                        <p className="text-gray-600 dark:text-white mb-2">{scholarship.provider} • {scholarship.scope}</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                                            ₹{scholarship.benefits.amount.toLocaleString()}
                                        </div>
                                        <div className="text-sm text-gray-500 dark:text-white">{scholarship.benefits.type}</div>
                                    </div>
                                </div>

                                <p className="text-gray-700 dark:text-white mb-4">{scholarship.description}</p>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="badge badge-primary">{scholarship.type}</span>
                                    <span className="badge badge-primary">{scholarship.country}</span>
                                    {scholarship.eligibilityCriteria.educationLevel.map((level, i) => (
                                        <span key={i} className="badge bg-purple-500/20 text-purple-700 dark:text-purple-300 border border-purple-500/30 dark:border-purple-500/50">{level}</span>
                                    ))}
                                </div>

                                {scholarship.matchDetails && scholarship.matchDetails.length > 0 && (
                                    <div className="bg-cyan-500/10 dark:bg-cyan-500/20 border border-cyan-500/30 dark:border-cyan-500/50 rounded-lg p-4 mb-4">
                                        <h4 className="font-semibold text-cyan-800 dark:text-cyan-300 mb-2">✓ Why you match:</h4>
                                        <ul className="text-sm text-cyan-700 dark:text-cyan-200 space-y-1">
                                            {scholarship.matchDetails.map((detail, i) => (
                                                <li key={i}>• {detail}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                <div className="flex gap-3">
                                    <a
                                        href={scholarship.applicationDetails.applicationLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-primary flex-1 text-center"
                                    >
                                        Apply Now →
                                    </a>
                                    <button
                                        onClick={() => saveScholarship(scholarship._id)}
                                        className="btn-secondary"
                                    >
                                        Save for Later
                                    </button>
                                    <Link
                                        to={`/scholarships/${scholarship._id}`}
                                        className="btn-secondary"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Recommendations;
