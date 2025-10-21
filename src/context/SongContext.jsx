
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

// IMPORTANT: Must match your Express server URL
const API_BASE_URL = 'https://song-ac7l.onrender.com/api';

// Create and export the context and hook
const SongContext = createContext(undefined);
export const useSongData = () => useContext(SongContext);

export const SongProvider = ({ children }) => {
    const [songs, setSongs] = useState([]);
    const [songLoading, setSongLoading] = useState(true);
    const [songError, setSongError] = useState(null);
    const [selectedSongId, setSelectedSongId] = useState(null);

    // Fetches all songs (for /api/song/all)
    const fetchAllSongs = useCallback(async () => {
        setSongLoading(true);
        setSongError(null);
        try {
            const response = await fetch(`${API_BASE_URL}/song/all`);
            
            if (!response.ok) {
                throw new Error("Failed to fetch song list.");
            }
            const data = await response.json();
            setSongs(data);
        } catch (err) {
            setSongError(err.message);
        } finally {
            setSongLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchAllSongs();
    }, [fetchAllSongs]);
    
    // Derived state for the currently playing song
    const currentSong = songs.find(s => s._id === selectedSongId) || null;

    const contextValue = {
        songs,
        loading: songLoading,
        error: songError,
        setSelectedSongId,
        song: currentSong,
    };

    return (
        <SongContext.Provider value={contextValue}>
            {children}
        </SongContext.Provider>
    );
};