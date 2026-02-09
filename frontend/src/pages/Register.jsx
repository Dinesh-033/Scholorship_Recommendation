import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [errors, setErrors] = useState({
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [touched, setTouched] = useState({
        email: false,
        password: false,
        confirmPassword: false
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { register } = useAuth();
    const navigate = useNavigate();

    // Email validation
    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            return 'Email is required';
        }
        if (!emailRegex.test(email)) {
            return 'Please enter a valid email address';
        }
        return '';
    };

    // Password validation
    const validatePassword = (password) => {
        if (!password) {
            return 'Password is required';
        }
        if (password.length < 6) {
            return 'Password must be at least 6 characters';
        }
        return '';
    };

    // Confirm password validation
    const validateConfirmPassword = (confirmPassword, password) => {
        if (!confirmPassword) {
            return 'Please confirm your password';
        }
        if (confirmPassword !== password) {
            return 'Passwords do not match';
        }
        return '';
    };

    // Calculate password strength
    const getPasswordStrength = (password) => {
        if (!password) return { strength: 'none', color: 'gray', percentage: 0 };

        let score = 0;

        // Length check
        if (password.length >= 6) score += 25;
        if (password.length >= 8) score += 15;
        if (password.length >= 12) score += 10;

        // Character variety
        if (/[a-z]/.test(password)) score += 15;
        if (/[A-Z]/.test(password)) score += 15;
        if (/[0-9]/.test(password)) score += 10;
        if (/[^a-zA-Z0-9]/.test(password)) score += 10;

        if (score < 40) return { strength: 'Weak', color: 'red', percentage: score };
        if (score < 70) return { strength: 'Medium', color: 'yellow', percentage: score };
        return { strength: 'Strong', color: 'green', percentage: score };
    };

    // Check password requirements
    const getPasswordRequirements = (password) => {
        return {
            length: password.length >= 6,
            uppercase: /[A-Z]/.test(password),
            lowercase: /[a-z]/.test(password),
            number: /[0-9]/.test(password),
            special: /[^a-zA-Z0-9]/.test(password)
        };
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });

        // Real-time validation for touched fields
        if (touched[name]) {
            if (name === 'email') {
                setErrors({ ...errors, email: validateEmail(value) });
            } else if (name === 'password') {
                setErrors({
                    ...errors,
                    password: validatePassword(value),
                    confirmPassword: formData.confirmPassword ? validateConfirmPassword(formData.confirmPassword, value) : ''
                });
            } else if (name === 'confirmPassword') {
                setErrors({ ...errors, confirmPassword: validateConfirmPassword(value, formData.password) });
            }
        }
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        setTouched({ ...touched, [name]: true });

        // Validate on blur
        if (name === 'email') {
            setErrors({ ...errors, email: validateEmail(value) });
        } else if (name === 'password') {
            setErrors({ ...errors, password: validatePassword(value) });
        } else if (name === 'confirmPassword') {
            setErrors({ ...errors, confirmPassword: validateConfirmPassword(value, formData.password) });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validate all fields
        const emailError = validateEmail(formData.email);
        const passwordError = validatePassword(formData.password);
        const confirmPasswordError = validateConfirmPassword(formData.confirmPassword, formData.password);

        setErrors({
            email: emailError,
            password: passwordError,
            confirmPassword: confirmPasswordError
        });

        setTouched({
            email: true,
            password: true,
            confirmPassword: true
        });

        // If there are validation errors, don't submit
        if (emailError || passwordError || confirmPasswordError) {
            return;
        }

        setLoading(true);

        const result = await register(formData.email, formData.password);

        if (result.success) {
            navigate('/profile');
        } else {
            setError(result.message);
        }

        setLoading(false);
    };

    // Check if form is valid
    const isFormValid = () => {
        return formData.email &&
            formData.password &&
            formData.confirmPassword &&
            !errors.email &&
            !errors.password &&
            !errors.confirmPassword;
    };

    const passwordStrength = getPasswordStrength(formData.password);
    const passwordRequirements = getPasswordRequirements(formData.password);

    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full">
                <div className="card-gradient animate-fade-in">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-gradient">Create Account</h2>
                        <p className="mt-2 text-gray-600 dark:text-gray-300">Start your scholarship journey today</p>
                    </div>

                    {error && (
                        <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 p-4 mb-6 rounded">
                            <p className="text-red-700 dark:text-red-300">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="email" className="label">
                                Email Address
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                className={`input-field ${touched.email
                                        ? errors.email
                                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                                            : 'border-green-500 focus:border-green-500 focus:ring-green-500'
                                        : ''
                                    }`}
                                placeholder="your.email@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                            {touched.email && errors.email && (
                                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="password" className="label">
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                className={`input-field ${touched.password
                                        ? errors.password
                                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                                            : 'border-green-500 focus:border-green-500 focus:ring-green-500'
                                        : ''
                                    }`}
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                            {touched.password && errors.password && (
                                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                    {errors.password}
                                </p>
                            )}

                            {/* Password Strength Indicator */}
                            {formData.password && (
                                <div className="mt-2">
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-xs text-gray-600 dark:text-gray-400">Password Strength:</span>
                                        <span className={`text-xs font-semibold text-${passwordStrength.color}-600 dark:text-${passwordStrength.color}-400`}>
                                            {passwordStrength.strength}
                                        </span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                        <div
                                            className={`h-2 rounded-full transition-all duration-300 ${passwordStrength.color === 'red' ? 'bg-red-500' :
                                                    passwordStrength.color === 'yellow' ? 'bg-yellow-500' :
                                                        'bg-green-500'
                                                }`}
                                            style={{ width: `${passwordStrength.percentage}%` }}
                                        ></div>
                                    </div>
                                </div>
                            )}

                            {/* Password Requirements Checklist */}
                            {formData.password && (
                                <div className="mt-3 space-y-1">
                                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Password must contain:</p>
                                    <div className="space-y-1">
                                        <div className="flex items-center text-xs">
                                            <span className={passwordRequirements.length ? 'text-green-600 dark:text-green-400' : 'text-gray-400'}>
                                                {passwordRequirements.length ? '✓' : '○'} At least 6 characters
                                            </span>
                                        </div>
                                        <div className="flex items-center text-xs">
                                            <span className={passwordRequirements.uppercase ? 'text-green-600 dark:text-green-400' : 'text-gray-400'}>
                                                {passwordRequirements.uppercase ? '✓' : '○'} Uppercase letter (recommended)
                                            </span>
                                        </div>
                                        <div className="flex items-center text-xs">
                                            <span className={passwordRequirements.lowercase ? 'text-green-600 dark:text-green-400' : 'text-gray-400'}>
                                                {passwordRequirements.lowercase ? '✓' : '○'} Lowercase letter (recommended)
                                            </span>
                                        </div>
                                        <div className="flex items-center text-xs">
                                            <span className={passwordRequirements.number ? 'text-green-600 dark:text-green-400' : 'text-gray-400'}>
                                                {passwordRequirements.number ? '✓' : '○'} Number (recommended)
                                            </span>
                                        </div>
                                        <div className="flex items-center text-xs">
                                            <span className={passwordRequirements.special ? 'text-green-600 dark:text-green-400' : 'text-gray-400'}>
                                                {passwordRequirements.special ? '✓' : '○'} Special character (recommended)
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="label">
                                Confirm Password
                            </label>
                            <input
                                id="confirmPassword"
                                name="confirmPassword"
                                type="password"
                                className={`input-field ${touched.confirmPassword
                                        ? errors.confirmPassword
                                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                                            : 'border-green-500 focus:border-green-500 focus:ring-green-500'
                                        : ''
                                    }`}
                                placeholder="••••••••"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                            {touched.confirmPassword && errors.confirmPassword && (
                                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                    {errors.confirmPassword}
                                </p>
                            )}
                            {touched.confirmPassword && !errors.confirmPassword && formData.confirmPassword && (
                                <p className="mt-1 text-sm text-green-600 dark:text-green-400">
                                    ✓ Passwords match
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={loading || !isFormValid()}
                            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center">
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Creating account...
                                </span>
                            ) : (
                                'Create Account'
                            )}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-gray-600 dark:text-gray-300">
                            Already have an account?{' '}
                            <Link to="/login" className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold">
                                Sign in here
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
