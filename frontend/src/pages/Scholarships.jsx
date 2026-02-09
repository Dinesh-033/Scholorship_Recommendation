import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import ScholarshipModal from '../components/ScholarshipModal';

const Scholarships = () => {
    const [scholarships, setScholarships] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedScholarship, setSelectedScholarship] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [filters, setFilters] = useState({
        type: '',
        scope: '',
        educationLevel: '',
        search: ''
    });

    const fetchScholarships = useCallback(async () => {
        try {
            const params = new URLSearchParams();
            if (filters.type) params.append('type', filters.type);
            if (filters.scope) params.append('scope', filters.scope);
            if (filters.educationLevel) params.append('educationLevel', filters.educationLevel);
            if (filters.search) params.append('search', filters.search);
            params.append('limit', '100'); // Fetch up to 100 scholarships

            const response = await api.get(`/scholarships?${params.toString()}`);
            setScholarships(response.data.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching scholarships:', error);
            setLoading(false);
        }
    }, [filters]);

    useEffect(() => {
        fetchScholarships();
    }, [fetchScholarships]);

    const handleFilterChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        });
    };

    const clearFilters = () => {
        setFilters({
            type: '',
            scope: '',
            educationLevel: '',
            search: ''
        });
    };

    const openModal = (scholarship) => {
        setSelectedScholarship(scholarship);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setTimeout(() => setSelectedScholarship(null), 300);
    };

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
                    <h1 className="text-4xl font-bold text-gradient mb-2 dark:text-gray-100">Browse Scholarships</h1>
                    <p className="text-gray-600 dark:text-white">Explore all available scholarship opportunities</p>
                </div>

                {/* Filters */}
                <div className="card mb-8">
                    <h2 className="text-xl font-bold mb-4 dark:text-gray-100">Filters</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                            <label className="label">Search</label>
                            <input
                                type="text"
                                name="search"
                                placeholder="Search scholarships..."
                                className="input-field"
                                value={filters.search}
                                onChange={handleFilterChange}
                            />
                        </div>
                        <div>
                            <label className="label">Type</label>
                            <select name="type" className="input-field" value={filters.type} onChange={handleFilterChange}>
                                <option value="">All Types</option>
                                <option value="Merit-based">Merit-based</option>
                                <option value="Need-based">Need-based</option>
                                <option value="Sports">Sports</option>
                                <option value="Research">Research</option>
                                <option value="Mixed">Mixed</option>
                            </select>
                        </div>
                        <div>
                            <label className="label">Scope</label>
                            <select name="scope" className="input-field" value={filters.scope} onChange={handleFilterChange}>
                                <option value="">All Scopes</option>
                                <option value="National">National</option>
                                <option value="State">State</option>
                                <option value="International">International</option>
                            </select>
                        </div>
                        <div>
                            <label className="label">Education Level</label>
                            <select name="educationLevel" className="input-field" value={filters.educationLevel} onChange={handleFilterChange}>
                                <option value="">All Levels</option>
                                <option value="10th">10th</option>
                                <option value="12th">12th</option>
                                <option value="Undergraduate">Undergraduate</option>
                                <option value="Postgraduate">Postgraduate</option>
                                <option value="PhD">PhD</option>
                            </select>
                        </div>
                    </div>
                    <button onClick={clearFilters} className="mt-4 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold">
                        Clear All Filters
                    </button>
                </div>

                {/* Results */}
                <div className="mb-4">
                    <p className="text-gray-600 dark:text-white">Found {scholarships.length} scholarships</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {scholarships.map((scholarship, index) => (
                        <div key={scholarship._id} className="card hover:scale-105 transition-transform animate-fade-in" style={{ animationDelay: `${index * 0.05}s` }}>
                            <div className="mb-4">
                                <h3 className="text-xl font-bold text-gray-800 mb-2 dark:text-gray-100">{scholarship.name}</h3>
                                <p className="text-sm text-gray-500 dark:text-white mb-2">{scholarship.provider}</p>
                                <div className="flex flex-wrap gap-2">
                                    <span className="badge badge-primary">{scholarship.type}</span>
                                    <span className="badge badge-success">{scholarship.scope}</span>
                                </div>
                            </div>

                            <p className="text-gray-700 dark:text-white text-sm mb-4 line-clamp-3">{scholarship.description}</p>

                            <div className="mb-4">
                                <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                                    ₹{scholarship.benefits.amount.toLocaleString()}
                                </div>
                                <div className="text-sm text-gray-500 dark:text-white">{scholarship.benefits.type}</div>
                            </div>

                            <div className="flex gap-2">
                                <button
                                    onClick={() => openModal(scholarship)}
                                    className="btn-primary flex-1"
                                >
                                    Quick View
                                </button>
                                <Link
                                    to={`/scholarships/${scholarship._id}`}
                                    className="px-4 py-2 border border-primary-600 dark:border-primary-400 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors text-center"
                                >
                                    Full Details
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {scholarships.length === 0 && (
                    <div className="card text-center py-12">
                        <p className="text-gray-600 dark:text-white text-lg">No scholarships found matching your filters.</p>
                    </div>
                )}

                {/* Scholarship Detail Modal */}
                <ScholarshipModal
                    scholarship={selectedScholarship}
                    isOpen={isModalOpen}
                    onClose={closeModal}
                />
            </div>
        </div>
    );
};

export default Scholarships;
