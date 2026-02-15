import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = React.useState(false);
    const { userInfo, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="sticky top-0 z-50 bg-cream/95 backdrop-blur-md border-b border-cream-dark py-4">
            <div className="max-width-1280 mx-auto px-6 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 group cursor-pointer">
                    <span className="text-2xl text-saffron group-hover:scale-110 transition-transform">ॐ</span>
                    <span className="font-display text-xl font-bold text-gray-900 tracking-tight">
                        Spiritual Connect
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {[
                        { name: 'Home', path: '/' },
                        { name: 'Events', path: '#' },
                        { name: 'Yatras', path: '#' },
                        { name: 'Bhandaras', path: '#' },
                    ].map((item) => (
                        <Link
                            key={item.name}
                            to={item.path}
                            className="text-gray-600 hover:text-saffron transition-colors text-sm font-medium"
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>

                <div className="hidden md:flex items-center gap-4">
                    {userInfo ? (
                        <div className="flex items-center gap-4">
                            <Link to="/dashboard" className="btn btn-text flex items-center gap-2">
                                <LayoutDashboard size={18} />
                                Dashboard
                            </Link>
                            <button onClick={handleLogout} className="btn btn-secondary flex items-center gap-2">
                                <LogOut size={18} />
                                Logout
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link to="/login" className="btn btn-text flex items-center gap-2">
                                <User size={18} />
                                Login
                            </Link>
                            <Link to="/signup" className="btn btn-primary">
                                Create Account
                            </Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} className="text-gray-900">
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-cream border-t border-cream-dark p-6 space-y-4 animate-in fade-in slide-in-from-top-4">
                    {[
                        { name: 'Home', path: '/' },
                        { name: 'Events', path: '#' },
                        { name: 'Yatras', path: '#' },
                        { name: 'Bhandaras', path: '#' },
                    ].map((item) => (
                        <Link
                            key={item.name}
                            to={item.path}
                            onClick={() => setIsOpen(false)}
                            className="block w-full text-left text-gray-600 hover:text-saffron py-2"
                        >
                            {item.name}
                        </Link>
                    ))}
                    <div className="pt-4 flex flex-col gap-3">
                        {userInfo ? (
                            <>
                                <Link to="/dashboard" onClick={() => setIsOpen(false)} className="btn btn-secondary w-full text-center">Dashboard</Link>
                                <button onClick={handleLogout} className="btn btn-primary w-full text-center">Logout</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" onClick={() => setIsOpen(false)} className="btn btn-secondary w-full text-center">Login</Link>
                                <Link to="/signup" onClick={() => setIsOpen(false)} className="btn btn-primary w-full text-center">Join Community</Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};
