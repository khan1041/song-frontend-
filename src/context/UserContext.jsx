
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

// IMPORTANT: Must match your Express server URL
const API_BASE_URL = 'https://song-ac7l.onrender.com/api';

// Create and export the context and hook
const UserContext = createContext(undefined);
export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
    // 1. Initial state for user is null, token is loaded from local storage
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token') || null);
    // Loading starts as TRUE, preventing components from rendering data prematurely
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const getAuthHeaders = (authToken) => ({
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken || token}`,
    });

    // Fetches user profile data from the backend to re-hydrate state after refresh/login
    const fetchUserProfile = useCallback(async (authToken) => {
        const currentToken = authToken || token;
        if (!currentToken) {
            setUser(null);
            setLoading(false); // Authentication check finished (unauthenticated)
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/user/me`, {
                method: 'GET',
                headers: getAuthHeaders(currentToken),
            });

            if (response.ok) {
                const data = await response.json();
                // 3. This updates the user state with the saveMark array from the database
                setUser(data.user); 
            } else {
                throw new Error("Token expired or invalid.");
            }
        } catch (err) {
            console.error('Profile fetch failed:', err);
            // On failure, clear token and user state
            localStorage.removeItem('token');
            setToken(null);
            setUser(null);
        } finally {
            // 4. Loading is set to false ONLY after the database check is done
            setLoading(false);
        }
    }, [token]);

    // 2. Runs once on mount (with the token from localStorage) and again if the token changes
    useEffect(() => {
        fetchUserProfile(token);
    }, [token, fetchUserProfile]);

    // ... (handleAuth, registerUser, loginUser, logout functions are unchanged) ...
    const handleAuth = async (endpoint, userData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(`${API_BASE_URL}/user/${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userData),
            });

            if (!response.ok) {
                const errorBody = await response.json().catch(() => ({ message: 'Authentication failed.' }));
                throw new Error(errorBody.message || `HTTP error! Status: ${response.status}`);
            }

            const data = await response.json();
            const newToken = data.token;
            
            localStorage.setItem('token', newToken);
            setToken(newToken); 
            // NOTE: fetchUserProfile will run via useEffect and populate `user` with the saved songs after login
            return { success: true, message: data.message };
            
        } catch (err) {
            setLoading(false);
            setError(err.message);
            throw err;
        }
    };

    const registerUser = (userData) => handleAuth('register', userData);
    const loginUser = (credentials) => handleAuth('login', credentials);

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
        setError(null);
    };


    // SaveMark Logic (for /api/song/save/:id and /api/song/remove/:id)
    const isSongSaved = useCallback((songId) => user?.saveMark?.includes(songId) || false, [user]);
    const toggleSaveMark = async (songId) => {
        if (!user) throw new Error("User not authenticated to save songs.");

        const isSaved = isSongSaved(songId);
        const endpoint = isSaved ? `/song/remove/${songId}` : `/song/save/${songId}`;
        const method = isSaved ? 'DELETE' : 'POST';

        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                method: method,
                headers: getAuthHeaders(token),
            });

            if (!response.ok) {
                const errorBody = await response.json().catch(() => ({ message: 'Save action failed.' }));
                throw new Error(errorBody.message || `Failed to update save mark.`);
            }

            const data = await response.json();
            
            // This local update is key to instantly reflecting the change without a full refresh
            setUser(prevUser => ({
                ...prevUser,
                saveMark: data.data || prevUser.saveMark 
            }));
            
            return { success: true };

        } catch (err) {
            throw err;
        }
    };

    const contextValue = {
        user,
        loading,
        error,
        isAuthenticated: !!token && !!user,
        savedSongs: user?.saveMark || [], 
        registerUser,
        loginUser,
        logout,
        toggleSaveMark, 
        isSongSaved,
    };

    return (
        <UserContext.Provider value={contextValue}>
            {children}
        </UserContext.Provider>
    );
};