import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CalendarDays, LogOut, User as UserIcon } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2 text-indigo-600">
                    <CalendarDays className="h-8 w-8" />
                    <span className="text-2xl font-bold tracking-tight">Evently</span>
                </Link>

                <nav className="hidden md:flex items-center gap-8 font-medium text-slate-600">
                    <Link to="/" className="hover:text-indigo-600 transition-colors">Home</Link>
                    <Link to="/about" className="hover:text-indigo-600 transition-colors">About</Link>
                    <Link to="/contact" className="hover:text-indigo-600 transition-colors">Contact</Link>
                    
                    {user?.role === 'admin' && (
                        <Link to="/admin" className="hover:text-indigo-600 transition-colors bg-indigo-50 px-3 py-1.5 rounded-full text-indigo-700">Admin Dashboard</Link>
                    )}
                </nav>

                <div className="flex items-center gap-4">
                    {user ? (
                        <div className="flex items-center gap-4">
                            <span className="text-sm font-medium text-slate-600 flex items-center gap-2">
                                <UserIcon size={16} />
                                {user.name}
                            </span>
                            <button 
                                onClick={handleLogout}
                                className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700 font-medium transition-colors"
                            >
                                <LogOut size={16} />
                                Logout
                            </button>
                        </div>
                    ) : (
                        <div className="flex gap-4">
                            <Link to="/login" className="text-indigo-600 hover:text-indigo-700 font-medium px-4 py-2">
                                Login
                            </Link>
                            <Link to="/register" className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2 rounded-full transition-all shadow-md hover:shadow-lg">
                                Register
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;
