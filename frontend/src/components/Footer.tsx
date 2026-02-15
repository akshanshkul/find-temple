import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 py-16">
            <div className="container-sacred grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-1">
                    <div className="flex items-center gap-2 mb-6">
                        <span className="text-2xl text-saffron">ॐ</span>
                        <span className="font-display text-2xl font-bold text-white tracking-tight">
                            Spiritual Connect
                        </span>
                    </div>
                    <p className="text-gray-400 leading-relaxed">
                        Connecting souls through the divine vibrations of Kirtan,
                        the joy of Seva, and the wisdom of Dharma.
                    </p>
                </div>

                <div>
                    <h4 className="text-white font-display text-lg font-semibold mb-6">Events</h4>
                    <ul className="space-y-4">
                        <li><a href="#" className="hover:text-saffron transition-colors">Find Kirtans</a></li>
                        <li><a href="#" className="hover:text-saffron transition-colors">Bhandara List</a></li>
                        <li><a href="#" className="hover:text-saffron transition-colors">Upcoming Yatras</a></li>
                        <li><a href="#" className="hover:text-saffron transition-colors">Create Event</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-display text-lg font-semibold mb-6">Community</h4>
                    <ul className="space-y-4">
                        <li><a href="#" className="hover:text-saffron transition-colors">Discussion Forum</a></li>
                        <li><a href="#" className="hover:text-saffron transition-colors">Success Stories</a></li>
                        <li><a href="#" className="hover:text-saffron transition-colors">Volunteering</a></li>
                        <li><a href="#" className="hover:text-saffron transition-colors">Guidelines</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-display text-lg font-semibold mb-6">Support</h4>
                    <ul className="space-y-4">
                        <li><a href="#" className="hover:text-saffron transition-colors">Help Center</a></li>
                        <li><a href="#" className="hover:text-saffron transition-colors">Contact Us</a></li>
                        <li><a href="#" className="hover:text-saffron transition-colors">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-saffron transition-colors">Terms of Service</a></li>
                    </ul>
                </div>
            </div>

            <div className="container-sacred mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} Spiritual Connect. All rights reserved. Made with 🙏 for the global community.
            </div>
        </footer>
    );
};
