import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';

const ScholarshipDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [scholarship, setScholarship] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchScholarship = async () => {
            try {
                const response = await api.get(`/scholarships/${id}`);
                setScholarship(response.data.data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching scholarship:', error);
                setError('Failed to load scholarship details');
                setLoading(false);
            }
        };

        fetchScholarship();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary-600"></div>
            </div>
        );
    }

    if (error || !scholarship) {
        return (
            <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <div className="card text-center py-12">
                        <p className="text-red-600 dark:text-red-400 text-lg mb-4">{error || 'Scholarship not found'}</p>
                        <button onClick={() => navigate('/scholarships')} className="btn-primary">
                            Back to Browse
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="mb-6 flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold"
                >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back
                </button>

                {/* Header Card */}
                <div className="card-gradient mb-8">
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                                {scholarship.name}
                            </h1>
                            <div className="flex flex-wrap gap-2 mb-4">
                                <span className="badge badge-primary">{scholarship.type}</span>
                                <span className="badge badge-success">{scholarship.scope}</span>
                                <span className="badge badge-primary">{scholarship.country}</span>
                            </div>
                            <p className="text-gray-600 dark:text-white text-lg mb-4">
                                <strong>Provider:</strong> {scholarship.provider}
                            </p>
                        </div>
                        <div className="text-right">
                            <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                                ₹{scholarship.benefits.amount.toLocaleString()}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-white">{scholarship.benefits.type}</div>
                        </div>
                    </div>

                    <p className="text-gray-700 dark:text-white text-lg leading-relaxed">
                        {scholarship.description}
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Benefits */}
                        <div className="card">
                            <h2 className="text-2xl font-bold mb-4 dark:text-white">💰 Benefits</h2>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                                    <span className="font-semibold dark:text-white">Amount:</span>
                                    <span className="text-primary-600 dark:text-primary-400 font-bold text-xl">
                                        ₹{scholarship.benefits.amount.toLocaleString()} {scholarship.benefits.currency}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <span className="font-semibold dark:text-white">Type:</span>
                                    <span className="dark:text-white">{scholarship.benefits.type}</span>
                                </div>
                                {scholarship.benefits.additionalBenefits && scholarship.benefits.additionalBenefits.length > 0 && (
                                    <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                        <p className="font-semibold mb-2 dark:text-white">Additional Benefits:</p>
                                        <ul className="list-disc list-inside space-y-1 dark:text-white">
                                            {scholarship.benefits.additionalBenefits.map((benefit, index) => (
                                                <li key={index}>{benefit}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Eligibility Criteria */}
                        <div className="card">
                            <h2 className="text-2xl font-bold mb-4 dark:text-white">✅ Eligibility Criteria</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Age Range</p>
                                    <p className="font-semibold dark:text-white">{scholarship.eligibilityCriteria.minAge} - {scholarship.eligibilityCriteria.maxAge} years</p>
                                </div>
                                <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Gender</p>
                                    <p className="font-semibold dark:text-white">{scholarship.eligibilityCriteria.gender.join(', ')}</p>
                                </div>
                                <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Category</p>
                                    <p className="font-semibold dark:text-white">{scholarship.eligibilityCriteria.category.join(', ')}</p>
                                </div>
                                <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Nationality</p>
                                    <p className="font-semibold dark:text-white">{scholarship.eligibilityCriteria.nationality}</p>
                                </div>
                                <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Min Percentage</p>
                                    <p className="font-semibold dark:text-white">{scholarship.eligibilityCriteria.minPercentage}%</p>
                                </div>
                                <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Min CGPA</p>
                                    <p className="font-semibold dark:text-white">{scholarship.eligibilityCriteria.minCGPA}</p>
                                </div>
                                {scholarship.eligibilityCriteria.maxFamilyIncome !== Infinity && (
                                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Max Family Income</p>
                                        <p className="font-semibold dark:text-white">₹{scholarship.eligibilityCriteria.maxFamilyIncome.toLocaleString()}</p>
                                    </div>
                                )}
                                <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Education Level</p>
                                    <div className="flex flex-wrap gap-1 mt-1">
                                        {scholarship.eligibilityCriteria.educationLevel.map((level, i) => (
                                            <span key={i} className="badge bg-purple-500/20 text-purple-700 dark:text-purple-300 border border-purple-500/30 dark:border-purple-500/50 text-xs">
                                                {level}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Stream</p>
                                    <div className="flex flex-wrap gap-1 mt-1">
                                        {scholarship.eligibilityCriteria.stream.map((s, i) => (
                                            <span key={i} className="badge badge-primary text-xs">{s}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {scholarship.eligibilityCriteria.states && scholarship.eligibilityCriteria.states.length > 0 && (
                                <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                    <p className="font-semibold mb-2 dark:text-white">Applicable States:</p>
                                    <p className="dark:text-white">{scholarship.eligibilityCriteria.states.join(', ')}</p>
                                </div>
                            )}

                            {scholarship.eligibilityCriteria.disabilities && (
                                <div className="mt-4 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                                    <p className="font-semibold dark:text-white">✓ For Persons with Disabilities</p>
                                </div>
                            )}

                            {scholarship.eligibilityCriteria.sportsRequired && (
                                <div className="mt-4 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                                    <p className="font-semibold dark:text-white">⚽ Sports Achievement Required</p>
                                </div>
                            )}
                        </div>

                        {/* Required Documents */}
                        {scholarship.applicationDetails.requiredDocuments && scholarship.applicationDetails.requiredDocuments.length > 0 && (
                            <div className="card">
                                <h2 className="text-2xl font-bold mb-4 dark:text-white">📄 Required Documents</h2>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {scholarship.applicationDetails.requiredDocuments.map((doc, index) => (
                                        <li key={index} className="flex items-start">
                                            <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <span className="dark:text-white">{doc}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1 space-y-6">
                        {/* Application Timeline */}
                        <div className="card bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20">
                            <h2 className="text-xl font-bold mb-4 dark:text-white">📅 Application Timeline</h2>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Start Date</p>
                                    <p className="font-semibold text-green-600 dark:text-green-400">
                                        {formatDate(scholarship.applicationDetails.startDate)}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">End Date</p>
                                    <p className="font-semibold text-red-600 dark:text-red-400">
                                        {formatDate(scholarship.applicationDetails.endDate)}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Apply Button */}
                        {scholarship.applicationDetails.applicationLink && (
                            <a
                                href={scholarship.applicationDetails.applicationLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block w-full btn-primary text-center text-lg py-4"
                            >
                                Apply Now →
                            </a>
                        )}

                        {/* Tags */}
                        {scholarship.tags && scholarship.tags.length > 0 && (
                            <div className="card">
                                <h2 className="text-lg font-bold mb-3 dark:text-white">🏷️ Tags</h2>
                                <div className="flex flex-wrap gap-2">
                                    {scholarship.tags.map((tag, index) => (
                                        <span key={index} className="badge bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Quick Info */}
                        <div className="card bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500">
                            <h3 className="font-bold text-yellow-800 dark:text-yellow-300 mb-2">💡 Quick Tip</h3>
                            <p className="text-sm text-yellow-700 dark:text-yellow-200">
                                Make sure you have all required documents ready before starting your application. Check eligibility criteria carefully to ensure you qualify.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ScholarshipDetails;
