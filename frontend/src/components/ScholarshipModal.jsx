import PropTypes from 'prop-types';
import { X } from 'lucide-react';

const ScholarshipModal = ({ scholarship, isOpen, onClose }) => {
    if (!isOpen || !scholarship) return null;

    const formatCurrency = (amount, currency = 'INR') => {
        if (currency === 'INR') {
            return `₹${amount.toLocaleString()}`;
        }
        return `${currency} ${amount.toLocaleString()}`;
    };

    const formatDate = (date) => {
        if (!date) return 'Not specified';
        return new Date(date).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black bg-opacity-50 z-40 animate-fade-in"
                onClick={onClose}
            ></div>

            {/* Modal */}
            <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
                <div
                    className="card-gradient max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col animate-slide-up"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header - Fixed */}
                    <div className="flex justify-between items-start border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 flex-shrink-0">
                        <div className="flex-1">
                            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
                                {scholarship.name}
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300">{scholarship.provider}</p>
                            <div className="flex flex-wrap gap-2 mt-3">
                                <span className="badge badge-primary">{scholarship.type}</span>
                                <span className="badge badge-success">{scholarship.scope}</span>
                                <span className="badge badge-info">{scholarship.country}</span>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="ml-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors flex-shrink-0"
                            aria-label="Close modal"
                        >
                            <X className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                        </button>
                    </div>

                    {/* Content - Scrollable */}
                    <div className="overflow-y-auto flex-1 p-6">
                        <div className="space-y-6">
                            {/* Description */}
                            <section>
                                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">
                                    Description
                                </h3>
                                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                    {scholarship.description}
                                </p>
                            </section>

                            {/* Benefits */}
                            <section className="bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 p-4 rounded-lg">
                                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-3">
                                    💰 Benefits
                                </h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-700 dark:text-gray-300">Amount:</span>
                                        <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                                            {formatCurrency(scholarship.benefits.amount, scholarship.benefits.currency)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-700 dark:text-gray-300">Type:</span>
                                        <span className="font-semibold text-gray-800 dark:text-gray-100">
                                            {scholarship.benefits.type}
                                        </span>
                                    </div>
                                    {scholarship.benefits.additionalBenefits && scholarship.benefits.additionalBenefits.length > 0 && (
                                        <div className="mt-3">
                                            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                                Additional Benefits:
                                            </p>
                                            <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                                                {scholarship.benefits.additionalBenefits.map((benefit, index) => (
                                                    <li key={index} className="text-sm">{benefit}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </section>

                            {/* Eligibility Criteria */}
                            <section>
                                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-3">
                                    ✅ Eligibility Criteria
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {/* Age */}
                                    {(scholarship.eligibilityCriteria.minAge > 0 || scholarship.eligibilityCriteria.maxAge < 100) && (
                                        <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                                            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">Age Range</p>
                                            <p className="text-gray-800 dark:text-gray-100">
                                                {scholarship.eligibilityCriteria.minAge} - {scholarship.eligibilityCriteria.maxAge} years
                                            </p>
                                        </div>
                                    )}

                                    {/* Gender */}
                                    {scholarship.eligibilityCriteria.gender && scholarship.eligibilityCriteria.gender.length > 0 && (
                                        <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                                            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">Gender</p>
                                            <p className="text-gray-800 dark:text-gray-100">
                                                {scholarship.eligibilityCriteria.gender.join(', ')}
                                            </p>
                                        </div>
                                    )}

                                    {/* Category */}
                                    {scholarship.eligibilityCriteria.category && scholarship.eligibilityCriteria.category.length > 0 && (
                                        <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                                            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">Category</p>
                                            <p className="text-gray-800 dark:text-gray-100">
                                                {scholarship.eligibilityCriteria.category.join(', ')}
                                            </p>
                                        </div>
                                    )}

                                    {/* Education Level */}
                                    {scholarship.eligibilityCriteria.educationLevel && scholarship.eligibilityCriteria.educationLevel.length > 0 && (
                                        <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                                            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">Education Level</p>
                                            <p className="text-gray-800 dark:text-gray-100">
                                                {scholarship.eligibilityCriteria.educationLevel.join(', ')}
                                            </p>
                                        </div>
                                    )}

                                    {/* Stream */}
                                    {scholarship.eligibilityCriteria.stream && scholarship.eligibilityCriteria.stream.length > 0 && (
                                        <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                                            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">Stream</p>
                                            <p className="text-gray-800 dark:text-gray-100">
                                                {scholarship.eligibilityCriteria.stream.join(', ')}
                                            </p>
                                        </div>
                                    )}

                                    {/* Minimum Percentage */}
                                    {scholarship.eligibilityCriteria.minPercentage > 0 && (
                                        <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                                            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">Minimum Percentage</p>
                                            <p className="text-gray-800 dark:text-gray-100">
                                                {scholarship.eligibilityCriteria.minPercentage}%
                                            </p>
                                        </div>
                                    )}

                                    {/* Minimum CGPA */}
                                    {scholarship.eligibilityCriteria.minCGPA > 0 && (
                                        <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                                            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">Minimum CGPA</p>
                                            <p className="text-gray-800 dark:text-gray-100">
                                                {scholarship.eligibilityCriteria.minCGPA} / 10
                                            </p>
                                        </div>
                                    )}

                                    {/* Maximum Family Income */}
                                    {scholarship.eligibilityCriteria.maxFamilyIncome && scholarship.eligibilityCriteria.maxFamilyIncome !== Infinity && (
                                        <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                                            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">Max Family Income</p>
                                            <p className="text-gray-800 dark:text-gray-100">
                                                ₹{scholarship.eligibilityCriteria.maxFamilyIncome.toLocaleString()} per year
                                            </p>
                                        </div>
                                    )}

                                    {/* States */}
                                    {scholarship.eligibilityCriteria.states && scholarship.eligibilityCriteria.states.length > 0 && (
                                        <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg md:col-span-2">
                                            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">Applicable States</p>
                                            <p className="text-gray-800 dark:text-gray-100">
                                                {scholarship.eligibilityCriteria.states.join(', ')}
                                            </p>
                                        </div>
                                    )}

                                    {/* Nationality */}
                                    {scholarship.eligibilityCriteria.nationality && (
                                        <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                                            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">Nationality</p>
                                            <p className="text-gray-800 dark:text-gray-100">
                                                {scholarship.eligibilityCriteria.nationality}
                                            </p>
                                        </div>
                                    )}

                                    {/* Special Requirements */}
                                    {scholarship.eligibilityCriteria.disabilities && (
                                        <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                                            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">Special Requirement</p>
                                            <p className="text-gray-800 dark:text-gray-100">
                                                For persons with disabilities
                                            </p>
                                        </div>
                                    )}

                                    {scholarship.eligibilityCriteria.sportsRequired && (
                                        <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                                            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">Special Requirement</p>
                                            <p className="text-gray-800 dark:text-gray-100">
                                                Sports achievements required
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </section>

                            {/* Application Details */}
                            {scholarship.applicationDetails && (
                                <section>
                                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-3">
                                        📋 Application Details
                                    </h3>
                                    <div className="space-y-3">
                                        {scholarship.applicationDetails.startDate && (
                                            <div className="flex justify-between items-center">
                                                <span className="text-gray-700 dark:text-gray-300">Application Start:</span>
                                                <span className="font-semibold text-gray-800 dark:text-gray-100">
                                                    {formatDate(scholarship.applicationDetails.startDate)}
                                                </span>
                                            </div>
                                        )}
                                        {scholarship.applicationDetails.endDate && (
                                            <div className="flex justify-between items-center">
                                                <span className="text-gray-700 dark:text-gray-300">Application Deadline:</span>
                                                <span className="font-semibold text-red-600 dark:text-red-400">
                                                    {formatDate(scholarship.applicationDetails.endDate)}
                                                </span>
                                            </div>
                                        )}
                                        {scholarship.applicationDetails.requiredDocuments && scholarship.applicationDetails.requiredDocuments.length > 0 && (
                                            <div>
                                                <p className="text-gray-700 dark:text-gray-300 font-semibold mb-2">Required Documents:</p>
                                                <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                                                    {scholarship.applicationDetails.requiredDocuments.map((doc, index) => (
                                                        <li key={index}>{doc}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                        {scholarship.applicationDetails.applicationLink && (
                                            <div className="mt-4">
                                                <a
                                                    href={scholarship.applicationDetails.applicationLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="btn-primary inline-block"
                                                >
                                                    Apply Now →
                                                </a>
                                            </div>
                                        )}
                                    </div>
                                </section>
                            )}

                            {/* Tags */}
                            {scholarship.tags && scholarship.tags.length > 0 && (
                                <section>
                                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-3">
                                        🏷️ Tags
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {scholarship.tags.map((tag, index) => (
                                            <span key={index} className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </section>
                            )}
                        </div>
                    </div>

                    {/* Footer - Fixed */}
                    <div className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 flex justify-end gap-3 flex-shrink-0">
                        <button
                            onClick={onClose}
                            className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                        >
                            Close
                        </button>
                        {scholarship.applicationDetails?.applicationLink && (
                            <a
                                href={scholarship.applicationDetails.applicationLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary"
                            >
                                Apply Now
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

ScholarshipModal.propTypes = {
    scholarship: PropTypes.object,
    isOpen: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired
};

export default ScholarshipModal;
