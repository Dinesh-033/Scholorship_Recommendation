import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const Dashboard = () => {
    const { user } = useAuth();
    const [savedScholarships, setSavedScholarships] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchDashboardData = useCallback(async () => {
        try {
            const [savedResponse, statsResponse] = await Promise.all([
                api.get('/users/saved-scholarships'),
                api.get('/scholarships/stats')
            ]);

            setSavedScholarships(savedResponse.data.data);
            setStats(statsResponse.data.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchDashboardData();
    }, [fetchDashboardData]);

    const profileCompletion = user?.profileCompletion || 0;

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gradient mb-2">Welcome back, {user?.profile?.fullName || 'Student'}!</h1>
                    <p className="text-gray-600 dark:text-gray-300">Here's your scholarship dashboard</p>
                </div>

                {/* Profile Completion Alert */}
                {profileCompletion < 100 && (
                    <div className="bg-amber-500/10 dark:bg-amber-500/20 border-l-4 border-amber-500 p-6 rounded-lg mb-8 animate-fade-in">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-semibold text-amber-800 dark:text-amber-300 mb-2">
                                    Complete Your Profile ({profileCompletion}%)
                                </h3>
                                <p className="text-amber-700 dark:text-amber-200">
                                    A complete profile helps us find better scholarship matches for you.
                                </p>
                            </div>
                            <Link to="/profile" className="btn-primary">
                                Complete Now
                            </Link>
                        </div>
                        <div className="mt-4 w-full bg-amber-500/20 dark:bg-amber-500/30 rounded-full h-3">
                            <div
                                className="bg-amber-600 dark:bg-amber-500 h-3 rounded-full transition-all duration-500"
                                style={{ width: `${profileCompletion}%` }}
                            ></div>
                        </div>
                    </div>
                )}

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="card-gradient text-center">
                        <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                            {stats?.total || 0}
                        </div>
                        <div className="text-gray-600 dark:text-gray-300 font-medium">Total Scholarships</div>
                    </div>
                    <div className="card-gradient text-center">
                        <div className="text-4xl font-bold text-secondary-600 dark:text-secondary-400 mb-2">
                            {savedScholarships.length}
                        </div>
                        <div className="text-gray-600 dark:text-gray-300 font-medium">Saved Scholarships</div>
                    </div>
                    <div className="card-gradient text-center">
                        <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">
                            {profileCompletion}%
                        </div>
                        <div className="text-gray-600 dark:text-gray-300 font-medium">Profile Complete</div>
                    </div>
                    <div className="card-gradient text-center">
                        <div className="text-4xl font-bold text-orange-600 dark:text-orange-400 mb-2">
                            0
                        </div>
                        <div className="text-gray-600 dark:text-gray-300 font-medium">Applications</div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <Link to="/recommendations" className="card group hover:scale-105 hover:shadow-2xl transition-all duration-300 text-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 to-primary-600/0 group-hover:from-primary-500/10 group-hover:to-primary-600/10 transition-all duration-300"></div>
                        <div className="relative z-10">
                            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-2 dark:text-gray-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">Get Recommendations</h3>
                            <p className="text-gray-600 dark:text-gray-300">AI-powered scholarship matches</p>
                        </div>
                    </Link>

                    <Link to="/scholarships" className="card group hover:scale-105 hover:shadow-2xl transition-all duration-300 text-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-secondary-500/0 to-secondary-600/0 group-hover:from-secondary-500/10 group-hover:to-secondary-600/10 transition-all duration-300"></div>
                        <div className="relative z-10">
                            <div className="w-16 h-16 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-2 dark:text-gray-100 group-hover:text-secondary-600 dark:group-hover:text-secondary-400 transition-colors">Browse Scholarships</h3>
                            <p className="text-gray-600 dark:text-gray-300">Explore all available opportunities</p>
                        </div>
                    </Link>

                    <Link to="/profile" className="card group hover:scale-105 hover:shadow-2xl transition-all duration-300 text-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-green-600/0 group-hover:from-green-500/10 group-hover:to-green-600/10 transition-all duration-300"></div>
                        <div className="relative z-10">
                            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-2 dark:text-gray-100 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">Update Profile</h3>
                            <p className="text-gray-600 dark:text-gray-300">Keep your information current</p>
                        </div>
                    </Link>
                </div>

                {/* Saved Scholarships */}
                <div className="card">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold dark:text-gray-100">Saved Scholarships</h2>
                        <Link to="/saved" className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold">
                            View All →
                        </Link>
                    </div>

                    {savedScholarships.length === 0 ? (
                        <div className="text-center py-8">
                            <p className="text-gray-600 dark:text-gray-300 mb-4">You haven't saved any scholarships yet.</p>
                            <Link to="/recommendations" className="btn-primary">
                                Get Recommendations
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {savedScholarships.slice(0, 3).map((scholarship) => (
                                <div key={scholarship._id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-primary-300 dark:hover:border-primary-600 transition-colors">
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <h3 className="font-bold text-lg mb-1 dark:text-gray-100">{scholarship.name}</h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{scholarship.provider}</p>
                                            <div className="flex gap-2">
                                                <span className="badge badge-primary">{scholarship.type}</span>
                                                <span className="badge badge-success">{scholarship.scope}</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-xl font-bold text-primary-600 dark:text-primary-400">
                                                ₹{scholarship.benefits.amount.toLocaleString()}
                                            </div>
                                            <Link to={`/scholarships/${scholarship._id}`} className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300">
                                                View Details →
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
