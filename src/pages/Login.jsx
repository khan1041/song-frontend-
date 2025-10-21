
import React, { useState } from 'react';

// Use 'authToken' as the key for localStorage
const AUTH_TOKEN_KEY = 'authToken'; 

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    // Exponential backoff utility function for retries
    const callApiWithRetry = async (url, options, maxRetries = 3) => {
        let attempt = 0;
        while (attempt < maxRetries) {
            try {
                // Perform the fetch request
                const response = await fetch(url, options);

                // Handle non-2xx status codes
                if (!response.ok) {
                    const errorData = await response.json();
                    // Throw an error with the backend's message
                    throw new Error(errorData.message || `HTTP error! Status: ${response.status}`);
                }

                // Parse and return successful response data
                return response.json();

            } catch (error) {
                // If it's a connection error or a thrown backend message error
                attempt++;
                if (attempt >= maxRetries) {
                    console.error('Max retries reached:', error.message);
                    throw error; // Re-throw to be caught by handleSubmit
                }

                // Calculate exponential backoff delay (1s, 2s, 4s...)
                const delay = Math.pow(2, attempt) * 1000;
                console.log(`Retrying in ${delay}ms (Attempt ${attempt}/${maxRetries})...`);
                await new Promise(resolve => setTimeout(resolve, delay));
            }
        }
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(''); 
        setIsError(false);
        setIsLoading(true);

        const loginPayload = { email, password };

        try {
            // Call API with retry logic
            const result = await callApiWithRetry(
                'http://localhost:3000/api/user/login', 
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(loginPayload),
                }
            );

            // Successful login (status 200 handled in callApiWithRetry)
            const token = result.token;
            
            // --- MANDATORY CHANGE: Save the token to localStorage ---
            if (token) {
                localStorage.setItem(AUTH_TOKEN_KEY, token);
                setMessage('Login Successful! Token saved locally.');
                console.log('JWT Token saved to localStorage:', token);
                // In a real app, you would redirect the user here.
            } else {
                throw new Error('Login failed: Token missing in response.');
            }
            // -------------------------------------------------------
            
        } catch (error) {
            // Handle error response from the backend or retry failures
            const errorMessage = error.message || 'An unexpected error occurred.';
            setMessage(`Login Failed: ${errorMessage}`);
            setIsError(true);
            console.error("Login attempt failed:", error);

        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4 font-sans">
            <div className="w-full max-w-md bg-white rounded-xl shadow-2xl p-8 space-y-6 transform transition duration-500 hover:shadow-3xl">
                <h2 className="text-3xl font-extrabold text-center text-indigo-700 tracking-tight">
                    Welcome Back 👋
                </h2>
                <p className="text-center text-gray-500">
                    Enter your credentials to access your account.
                </p>
                
                {/* Display Messages */}
                {message && (
                    <div className={`p-4 rounded-lg text-sm font-semibold border-l-4 ${
                        isError 
                            ? 'bg-red-50 border-red-400 text-red-700' 
                            : 'bg-green-50 border-green-400 text-green-700'
                    } transition-opacity duration-300`}>
                        {message}
                    </div>
                )}

                {isLoading && (
                    <div className="text-center text-sm font-medium text-indigo-600">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-indigo-500 inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Logging in...
                    </div>
                )}

                <form className="space-y-6" onSubmit={handleSubmit}>
                    {/* Email Field */}
                    <div>
                        <label 
                            htmlFor="email" 
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Email Address
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            disabled={isLoading}
                            className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150"
                            placeholder="e.g., jane.doe@company.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    {/* Password Field */}
                    <div>
                        <label 
                            htmlFor="password" 
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Password
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            disabled={isLoading}
                            className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    {/* Submit Button */}
                    <div>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-base font-semibold text-white 
                                ${isLoading 
                                    ? 'bg-indigo-400 cursor-not-allowed' 
                                    : 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-300 ease-in-out transform hover:scale-[1.01]'
                                }`}
                        >
                            {isLoading ? 'Processing...' : 'Secure Log In'}
                        </button>
                    </div>
                </form>

                <div className="mt-4 text-center">
                    <button 
                        onClick={() => console.log('Current Token:', localStorage.getItem(AUTH_TOKEN_KEY))}
                        className="text-xs text-indigo-500 hover:text-indigo-700 transition duration-150"
                    >
                        [Click to Check Console for Saved Token]
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;