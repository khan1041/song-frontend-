import React, { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext'; // <-- CORRECTED IMPORT PATH
import { LogOut, User, Key, Mail } from 'lucide-react'; 

const AuthForm = ({ view, setView }) => {
    // Destructure context values
    const { registerUser, loginUser, loading, error, isAuthenticated, user, logout } = useUser();
    
    // Corrected state initialization to use 'username' for consistency
    const [formData, setFormData] = useState({ username: '', email: '', password: '' }); 
    const [authError, setAuthError] = useState(null);

    // Clear local error when switching between login/register view
    useEffect(() => { setAuthError(null); }, [view]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setAuthError(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setAuthError(null);
        
        // Ensure the payload structure matches the context function requirements
        const payload = { 
            email: formData.email, 
            password: formData.password,
            // Use username for registration payload, but only if it's required by the backend
            ...(view === 'register' && { username: formData.username }) 
        };
        
        try {
            if (view === 'register') {
                await registerUser(payload);
            } else {
                // If your backend uses email OR username for login, adjust here. 
                // Using email for consistency with the input field.
                await loginUser({ email: formData.email, password: formData.password }); 
            }
            
            // -----------------------------------------------------------------
            // MANDATORY STEP: Transition the view to the main application page
            // after successful authentication.
            // Assuming the main application view is called 'dashboard'
            setView('dashboard'); 
            // -----------------------------------------------------------------
            
        } catch (err) {
            // Display specific error message from the context
            setAuthError(err.message || 'Authentication failed. Please try again.');
        }
    };

    if (isAuthenticated) {
        return (
            <div className="p-6 bg-gray-800 rounded-xl shadow-2xl space-y-4 w-full max-w-sm">
                <h3 className="text-xl font-bold text-green-400 truncate">
                    Welcome back, {user?.username || user?.email || 'User'}!
                </h3>
                <p className="text-gray-300">You are logged in. (View: dashboard)</p>
                <button
                    onClick={logout}
                    className="w-full py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition duration-200 flex items-center justify-center"
                >
                    <LogOut className="mr-2" size={20} /> Logout
                </button>
            </div>
        );
    }

    return (
        <div className="p-6 bg-gray-800 rounded-xl shadow-2xl space-y-6 w-full max-w-sm">
            <h3 className="text-2xl font-extrabold text-white text-center">
                {view === 'register' ? 'Create Account' : 'Sign In'}
            </h3>
            
            {(authError || error) && (
                <div className="p-3 bg-red-700 text-red-100 rounded-lg text-sm">
                    {authError || error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                {view === 'register' && (
                    <div className="relative">
                        <User className="absolute top-3 left-3 text-gray-400" size={20} />
                        <input
                            type="text"
                            name="username" // Name matches state field
                            placeholder="Username"
                            onChange={handleChange}
                            value={formData.username}
                            required
                            className="w-full pl-10 pr-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>
                )}
                <div className="relative">
                    <Mail className="absolute top-3 left-3 text-gray-400" size={20} />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        onChange={handleChange}
                        value={formData.email}
                        required
                        className="w-full pl-10 pr-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                </div>
                <div className="relative">
                    <Key className="absolute top-3 left-3 text-gray-400" size={20} />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        onChange={handleChange}
                        value={formData.password}
                        required
                        className="w-full pl-10 pr-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                </div>
                
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? 'Processing...' : (view === 'register' ? 'Register' : 'Login')}
                </button>
            </form>

            <p className="text-sm text-gray-400 text-center">
                {view === 'register' ? (
                    <>
                        Already have an account?{' '}
                        <button onClick={() => setView('login')} className="text-green-400 hover:text-green-300 font-semibold">
                            Login
                        </button>
                    </>
                ) : (
                    <>
                        Need an account?{' '}
                        <button onClick={() => setView('register')} className="text-green-400 hover:text-green-300 font-semibold">
                            Register
                        </button>
                    </>
                )}
            </p>
        </div>
    );
};

export default AuthForm;
