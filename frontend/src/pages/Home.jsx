import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
    const { isAuthenticated } = useAuth();

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center animate-fade-in">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">
                            <span className="text-gradient">Find Your Perfect</span>
                            <br />
                            <span className="text-gray-900 dark:text-gray-100">Scholarship Match</span>
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                            AI-powered scholarship recommendations for Indian students. Discover opportunities
                            from local government schemes to international programs.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            {isAuthenticated ? (
                                <>
                                    <Link to="/recommendations" className="btn-primary text-lg px-8 py-4">
                                        Get Recommendations
                                    </Link>
                                    <Link to="/scholarships" className="btn-secondary text-lg px-8 py-4">
                                        Browse Scholarships
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <Link to="/register" className="btn-primary text-lg px-8 py-4">
                                        Get Started Free
                                    </Link>
                                    <Link to="/login" className="btn-secondary text-lg px-8 py-4">
                                        Sign In
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"></div>
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-gray-800/30">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-12 text-gradient">
                        Why Choose ScholarshipFinder?
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="card text-center animate-slide-up">
                            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-2 dark:text-gray-100">AI-Powered Matching</h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Our advanced algorithm analyzes your profile to find scholarships with the highest match scores.
                            </p>
                        </div>

                        <div className="card text-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
                            <div className="w-16 h-16 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-2 dark:text-gray-100">Global Opportunities</h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Access scholarships from India and international programs across USA, UK, Germany, Australia, and more.
                            </p>
                        </div>

                        <div className="card text-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
                            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-2 dark:text-gray-100">Eligibility Checking</h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Automatically filter scholarships based on your academic performance, income, category, and more.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                        <div className="card-gradient">
                            <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">25+</div>
                            <div className="text-gray-600 dark:text-gray-300 font-medium">Scholarships Available</div>
                        </div>
                        <div className="card-gradient">
                            <div className="text-4xl font-bold text-secondary-600 dark:text-secondary-400 mb-2">10+</div>
                            <div className="text-gray-600 dark:text-gray-300 font-medium">Countries Covered</div>
                        </div>
                        <div className="card-gradient">
                            <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">₹50L+</div>
                            <div className="text-gray-600 dark:text-gray-300 font-medium">Max Scholarship Value</div>
                        </div>
                        <div className="card-gradient">
                            <div className="text-4xl font-bold text-orange-600 dark:text-orange-400 mb-2">100%</div>
                            <div className="text-gray-600 dark:text-gray-300 font-medium">Free to Use</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            {!isAuthenticated && (
                <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary-600 to-secondary-600">
                    <div className="max-w-4xl mx-auto text-center text-white">
                        <h2 className="text-4xl font-bold mb-4">Ready to Find Your Scholarship?</h2>
                        <p className="text-xl mb-8 opacity-90">
                            Join thousands of students who have found their perfect scholarship match
                        </p>
                        <Link to="/register" className="bg-white text-primary-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-200 inline-block">
                            Create Free Account
                        </Link>
                    </div>
                </section>
            )}
        </div>
    );
};

export default Home;
