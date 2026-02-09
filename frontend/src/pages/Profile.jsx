import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import ProfileSuccess from '../components/ProfileSuccess';

const Profile = () => {
    const { user, updateUser } = useAuth();
    const [formData, setFormData] = useState({
        fullName: '',
        dateOfBirth: '',
        gender: '',
        category: '',
        phoneNumber: '',
        state: '',
        district: '',
        pincode: '',
        currentEducationLevel: '',
        stream: '',
        institution: '',
        percentage: '',
        cgpa: '',
        yearOfStudy: '',
        annualFamilyIncome: '',
        fatherOccupation: '',
        motherOccupation: '',
        disabilities: false,
        disabilityType: '',
        sportsAchievements: false,
        preferredFieldOfStudy: ''
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [profileCompletion, setProfileCompletion] = useState(0);

    useEffect(() => {
        if (user?.profile) {
            setFormData({
                fullName: user.profile.fullName || '',
                dateOfBirth: user.profile.dateOfBirth ? user.profile.dateOfBirth.split('T')[0] : '',
                gender: user.profile.gender || '',
                category: user.profile.category || '',
                phoneNumber: user.profile.phoneNumber || '',
                state: user.profile.address?.state || '',
                district: user.profile.address?.district || '',
                pincode: user.profile.address?.pincode || '',
                currentEducationLevel: user.profile.currentEducationLevel || '',
                stream: user.profile.stream || '',
                institution: user.profile.institution || '',
                percentage: user.profile.percentage || '',
                cgpa: user.profile.cgpa || '',
                yearOfStudy: user.profile.yearOfStudy || '',
                annualFamilyIncome: user.profile.annualFamilyIncome || '',
                fatherOccupation: user.profile.fatherOccupation || '',
                motherOccupation: user.profile.motherOccupation || '',
                disabilities: user.profile.disabilities || false,
                disabilityType: user.profile.disabilityType || '',
                sportsAchievements: user.profile.sportsAchievements || false,
                preferredFieldOfStudy: user.profile.preferredFieldOfStudy || ''
            });
            setProfileCompletion(user.profileCompletion || 0);
        }
    }, [user]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSuccess(false);

        try {
            const profileData = {
                fullName: formData.fullName,
                dateOfBirth: formData.dateOfBirth,
                gender: formData.gender,
                category: formData.category,
                phoneNumber: formData.phoneNumber,
                address: {
                    state: formData.state,
                    district: formData.district,
                    pincode: formData.pincode
                },
                currentEducationLevel: formData.currentEducationLevel,
                stream: formData.stream,
                institution: formData.institution,
                percentage: parseFloat(formData.percentage) || 0,
                cgpa: parseFloat(formData.cgpa) || 0,
                yearOfStudy: parseInt(formData.yearOfStudy) || 0,
                annualFamilyIncome: parseFloat(formData.annualFamilyIncome) || 0,
                fatherOccupation: formData.fatherOccupation,
                motherOccupation: formData.motherOccupation,
                disabilities: formData.disabilities,
                disabilityType: formData.disabilityType,
                sportsAchievements: formData.sportsAchievements,
                preferredFieldOfStudy: formData.preferredFieldOfStudy
            };

            const response = await api.put('/users/profile', profileData);
            updateUser(response.data.data);
            setProfileCompletion(response.data.data.profileCompletion);
            setSuccess(true);
        } catch (error) {
            console.error('Profile update error:', error);
        }

        setLoading(false);
    };

    return (
        <>
            {/* Success Animation Overlay */}
            {success && <ProfileSuccess />}

            <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold text-gradient mb-2 dark:text-gray-100">Complete Your Profile</h1>
                        <p className="text-gray-600 dark:text-gray-300">Help us find the best scholarships for you</p>

                        {/* Profile Completion Bar */}
                        <div className="mt-6">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-semibold text-gray-700">Profile Completion</span>
                                <span className="text-sm font-bold text-primary-600 dark:text-gray-100">{profileCompletion}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3">
                                <div
                                    className="bg-gradient-to-r from-primary-500 to-secondary-500 h-3 rounded-full transition-all duration-500"
                                    style={{ width: `${profileCompletion}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Personal Information */}
                        <div className="card">
                            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">Personal Information</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="label">Full Name *</label>
                                    <input
                                        type="text"
                                        name="fullName"
                                        required
                                        className="input-field"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="label">Date of Birth *</label>
                                    <input
                                        type="date"
                                        name="dateOfBirth"
                                        required
                                        className="input-field"
                                        value={formData.dateOfBirth}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="label">Gender *</label>
                                    <select name="gender" required className="input-field" value={formData.gender} onChange={handleChange}>
                                        <option value="">Select Gender</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="label">Category *</label>
                                    <select name="category" required className="input-field" value={formData.category} onChange={handleChange}>
                                        <option value="">Select Category</option>
                                        <option value="General">General</option>
                                        <option value="OBC">OBC</option>
                                        <option value="SC">SC</option>
                                        <option value="ST">ST</option>
                                        <option value="EWS">EWS</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="label">Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phoneNumber"
                                        className="input-field"
                                        value={formData.phoneNumber}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Address */}
                        <div className="card">
                            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">Address</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div>
                                    <label className="label">State *</label>
                                    <input
                                        type="text"
                                        name="state"
                                        required
                                        className="input-field"
                                        value={formData.state}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="label">District</label>
                                    <input
                                        type="text"
                                        name="district"
                                        className="input-field"
                                        value={formData.district}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="label">Pincode</label>
                                    <input
                                        type="text"
                                        name="pincode"
                                        className="input-field"
                                        value={formData.pincode}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Academic Details */}
                        <div className="card">
                            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">Academic Details</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="label">Current Education Level *</label>
                                    <select name="currentEducationLevel" required className="input-field" value={formData.currentEducationLevel} onChange={handleChange}>
                                        <option value="">Select Level</option>
                                        <option value="10th">10th</option>
                                        <option value="12th">12th</option>
                                        <option value="Undergraduate">Undergraduate</option>
                                        <option value="Postgraduate">Postgraduate</option>
                                        <option value="PhD">PhD</option>
                                        <option value="Diploma">Diploma</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="label">Stream/Field *</label>
                                    <select name="stream" required className="input-field" value={formData.stream} onChange={handleChange}>
                                        <option value="">Select Stream</option>
                                        <option value="Science">Science</option>
                                        <option value="Commerce">Commerce</option>
                                        <option value="Arts">Arts</option>
                                        <option value="Engineering">Engineering</option>
                                        <option value="Medical">Medical</option>
                                        <option value="Law">Law</option>
                                        <option value="Management">Management</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="label">Institution Name *</label>
                                    <input
                                        type="text"
                                        name="institution"
                                        required
                                        className="input-field"
                                        value={formData.institution}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="label">Percentage</label>
                                    <input
                                        type="number"
                                        name="percentage"
                                        step="0.01"
                                        min="0"
                                        max="100"
                                        className="input-field"
                                        value={formData.percentage}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="label">CGPA</label>
                                    <input
                                        type="number"
                                        name="cgpa"
                                        step="0.01"
                                        min="0"
                                        max="10"
                                        className="input-field"
                                        value={formData.cgpa}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="label">Year of Study</label>
                                    <input
                                        type="number"
                                        name="yearOfStudy"
                                        min="1"
                                        max="7"
                                        className="input-field"
                                        value={formData.yearOfStudy}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Financial Details */}
                        <div className="card">
                            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">Financial Information</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="label">Annual Family Income (₹) *</label>
                                    <input
                                        type="number"
                                        name="annualFamilyIncome"
                                        required
                                        className="input-field"
                                        value={formData.annualFamilyIncome}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="label">Father's Occupation</label>
                                    <input
                                        type="text"
                                        name="fatherOccupation"
                                        className="input-field"
                                        value={formData.fatherOccupation}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="label">Mother's Occupation</label>
                                    <input
                                        type="text"
                                        name="motherOccupation"
                                        className="input-field"
                                        value={formData.motherOccupation}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Additional Information */}
                        <div className="card">
                            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">Additional Information</h2>
                            <div className="space-y-4">
                                <div className="flex items-center">
                                    <input
                                        type="checkbox"
                                        name="disabilities"
                                        id="disabilities"
                                        className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                                        checked={formData.disabilities}
                                        onChange={handleChange}
                                    />
                                    <label htmlFor="disabilities" className="ml-3 text-gray-700 font-medium">
                                        I have a disability
                                    </label>
                                </div>
                                {formData.disabilities && (
                                    <div>
                                        <label className="label">Disability Type</label>
                                        <input
                                            type="text"
                                            name="disabilityType"
                                            className="input-field"
                                            value={formData.disabilityType}
                                            onChange={handleChange}
                                        />
                                    </div>
                                )}
                                <div className="flex items-center">
                                    <input
                                        type="checkbox"
                                        name="sportsAchievements"
                                        id="sportsAchievements"
                                        className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                                        checked={formData.sportsAchievements}
                                        onChange={handleChange}
                                    />
                                    <label htmlFor="sportsAchievements" className="ml-3 text-gray-700 font-medium">
                                        I have sports achievements
                                    </label>
                                </div>
                                <div>
                                    <label className="label">Preferred Field of Study</label>
                                    <input
                                        type="text"
                                        name="preferredFieldOfStudy"
                                        className="input-field"
                                        placeholder="e.g., Computer Science, Medicine, Business"
                                        value={formData.preferredFieldOfStudy}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={loading}
                                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed px-12"
                            >
                                {loading ? 'Saving...' : 'Save Profile'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default Profile;
