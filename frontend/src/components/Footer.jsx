const Footer = () => {
    return (
        <footer className="bg-gradient-to-r from-gray-900 to-gray-800 dark:from-gray-950 dark:to-gray-900 text-white mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-2xl font-bold mb-4">ScholarshipFinder</h3>
                        <p className="text-gray-300 mb-4">
                            Empowering Indian students to find the perfect scholarships for their educational journey,
                            both locally and internationally.
                        </p>
                        <p className="text-sm text-gray-400">
                            © 2026 ScholarshipFinder. All rights reserved.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><a href="/scholarships" className="text-gray-300 hover:text-white transition-colors">Browse Scholarships</a></li>
                            <li><a href="/recommendations" className="text-gray-300 hover:text-white transition-colors">Get Recommendations</a></li>
                            <li><a href="/profile" className="text-gray-300 hover:text-white transition-colors">My Profile</a></li>
                            <li><a href="/dashboard" className="text-gray-300 hover:text-white transition-colors">Dashboard</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Resources</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
                            <li><a href="#" className="text-gray-300 hover:text-white transition-colors">How It Works</a></li>
                            <li><a href="#" className="text-gray-300 hover:text-white transition-colors">FAQs</a></li>
                            <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
