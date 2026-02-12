import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { FaBars, FaTimes, FaPaw } from 'react-icons/fa';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        logout();
        toast.success('Logged out successfully');
        navigate('/login');
        setIsOpen(false);
    };

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <nav className="bg-white shadow-md">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="flex items-center text-xl font-bold text-indigo-600">
                        <FaPaw className="mr-2" />
                        PetAdopt
                    </Link>

                    <div className="hidden md:flex space-x-8 items-center">
                        <Link to="/" className="text-gray-700 hover:text-indigo-600 transition">
                            Home
                        </Link>
                        <Link to="/pets" className="text-gray-700 hover:text-indigo-600 transition">
                            Browse Pets
                        </Link>
                        {user ? (
                            <>
                                <Link to="/dashboard" className="text-gray-700 hover:text-indigo-600 transition">
                                    Dashboard
                                </Link>
                                {user.role === 'admin' && (
                                    <Link to="/admin" className="text-gray-700 hover:text-indigo-600 transition">
                                        Admin
                                    </Link>
                                )}
                                <button
                                    onClick={handleLogout}
                                    className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-gray-700 hover:text-indigo-600 transition">
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>

                    <div className="md:hidden flex items-center">
                        <button onClick={toggleMenu} className="text-gray-700 focus:outline-none">
                            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white pb-4 px-4">
                    <div className="flex flex-col space-y-4">
                        <Link to="/" onClick={toggleMenu} className="text-gray-700 hover:text-indigo-600">
                            Home
                        </Link>
                        <Link to="/pets" onClick={toggleMenu} className="text-gray-700 hover:text-indigo-600">
                            Browse Pets
                        </Link>
                        {user ? (
                            <>
                                <Link to="/dashboard" onClick={toggleMenu} className="text-gray-700 hover:text-indigo-600">
                                    Dashboard
                                </Link>
                                {user.role === 'admin' && (
                                    <Link to="/admin" onClick={toggleMenu} className="text-gray-700 hover:text-indigo-600">
                                        Admin
                                    </Link>
                                )}
                                <button
                                    onClick={handleLogout}
                                    className="text-left text-gray-700 hover:text-indigo-600"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" onClick={toggleMenu} className="text-gray-700 hover:text-indigo-600">
                                    Login
                                </Link>
                                <Link to="/register" onClick={toggleMenu} className="text-gray-700 hover:text-indigo-600">
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
