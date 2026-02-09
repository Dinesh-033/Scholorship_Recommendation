import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';

const ProfileSuccess = ({ onComplete }) => {
    const navigate = useNavigate();

    useEffect(() => {
        // Auto-redirect after 2.5 seconds
        const timer = setTimeout(() => {
            window.scrollTo(0, 0); // Scroll to top before redirect
            if (onComplete) onComplete();
            navigate('/recommendations');
        }, 2500);

        return () => clearTimeout(timer);
    }, [navigate, onComplete]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="bg-white dark:bg-gray-800 rounded-3xl p-12 shadow-2xl max-w-md w-full mx-4 animate-scale-in">
                {/* Success Checkmark Circle */}
                <div className="relative mx-auto w-32 h-32 mb-6">
                    {/* Outer Circle */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-green-400 to-green-600 animate-scale-in shadow-lg shadow-green-500/50"></div>

                    {/* Checkmark */}
                    <svg
                        className="absolute inset-0 w-full h-full p-6"
                        viewBox="0 0 52 52"
                    >
                        <circle
                            className="checkmark-circle"
                            cx="26"
                            cy="26"
                            r="25"
                            fill="none"
                            stroke="white"
                            strokeWidth="3"
                        />
                        <path
                            className="checkmark-check"
                            fill="none"
                            stroke="white"
                            strokeWidth="4"
                            strokeLinecap="round"
                            d="M14 27l7.5 7.5L38 18"
                        />
                    </svg>
                </div>

                {/* Success Message */}
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gradient mb-3 animate-fade-in-up dark:text-gray-100">
                        Profile Saved!
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 text-lg mb-2 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        Your profile has been updated successfully
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                        Redirecting to recommendations...
                    </p>
                </div>

                {/* Loading Dots */}
                <div className="flex justify-center gap-2 mt-6 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                    <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                    <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
            </div>
        </div>
    );
};

ProfileSuccess.propTypes = {
    onComplete: PropTypes.func
};

export default ProfileSuccess;
