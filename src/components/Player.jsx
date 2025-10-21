
import React, { useState, useEffect } from 'react';
import { useSongData } from '../context/SongContext';
import { Link } from 'react-router-dom';

/**
 * The Player component displays the currently selected song, provides
 * audio playback, and includes links/actions (like favorite and navigation).
 */
const Player = () => {
    // Destructure 'song' from the context
    const { song } = useSongData();

    // Local state for the "Favorite" button
    const [isFavorite, setIsFavorite] = useState(false);

    // Reset favorite status when a new song is selected
    useEffect(() => {
        // In a real application, you would check if the new 'song' is in the user's favorites list
        setIsFavorite(false);
    }, [song]);

    const handleFavoriteClick = () => {
        if (song) {
            setIsFavorite(!isFavorite);
            // Placeholder: In a real app, you would call a function to update the global favorite list/API
            console.log(`Song "${song.title}" favorite status toggled.`);
        }
    };

    // Helper for favorite button icon styling (assuming Font Awesome is available globally)
    const favoriteIconClass = isFavorite 
        ? "fas fa-heart text-red-500 transition-colors duration-200" 
        : "far fa-heart text-gray-400 group-hover:text-red-400 transition-colors duration-200";

    return (
        <div className="p-6 bg-gray-900 rounded-xl shadow-2xl mt-4 w-full max-w-lg mx-auto border border-green-700/30">
            <h3 className="text-2xl font-bold text-green-400 mb-4 tracking-wide">
                Now Playing 🎧
            </h3>
            
            {song ? (
                <div className="space-y-6">
                    {/* --- Song Info Section --- */}
                    <div className="flex items-center space-x-4">
                        <img 
                            src={song.imageUrl || "https://placehold.co/80x80/10B981/ffffff?text=♪"}
                            alt={song.title}
                            className="w-20 h-20 object-cover rounded-lg shadow-lg flex-shrink-0 border-2 border-green-500/50"
                        />
                        <div className="min-w-0 flex-grow">
                            <p className="text-xl font-bold text-white truncate">{song.title}</p>
                            <p className="text-md text-gray-400 truncate mt-1">{song.artist}</p>
                        </div>
                        
                        {/* Favorite Button (positioned here for better visibility) */}
                        <button 
                            onClick={handleFavoriteClick}
                            className={`group p-2 rounded-full transition-all duration-300 ${song ? 'hover:bg-gray-800' : 'cursor-not-allowed opacity-50'}`}
                            disabled={!song}
                            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                        >
                            <i className={favoriteIconClass + ' text-xl'}></i>
                        </button>
                    </div>

                    {/* --- Audio Player Section --- */}
                    {song.audioUrl ? (
                        <div className="w-full">
                            <audio 
                                controls 
                                autoPlay 
                                // Key forces component re-render and audio reload on song change
                                key={song._id} 
                                className="w-full h-10 rounded-full bg-gray-800 text-white shadow-inner"
                            >
                                <source src={song.audioUrl} type="audio/mpeg" />
                                Your browser does not support the audio element.
                            </audio>
                        </div>
                    ) : (
                        <p className="text-yellow-400 text-sm italic p-2 bg-gray-800 rounded-md">
                            ⚠️ Warning: No playable audio URL found for this song.
                        </p>
                    )}
                    
                </div>
            ) : (
                // --- No Song Selected State ---
                <div className="text-center p-8 border-2 border-dashed border-gray-700 rounded-md">
                    <p className="text-gray-500 text-lg font-light">
                        <i className="fas fa-hand-point-up mr-2 text-green-500"></i>
                        Please select a song from the list to begin playback.
                    </p>
                </div>
            )}
            
            {/* --- Navigation & Action Links Section --- */}
            <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-700/50">
                <button
                    onClick={handleFavoriteClick}
                    className={`text-sm font-medium transition-colors ${
                        song 
                            ? (isFavorite ? 'text-red-400 hover:text-red-300' : 'text-gray-400 hover:text-white')
                            : 'text-gray-600 cursor-not-allowed'
                    }`}
                    disabled={!song}
                >
                    {isFavorite ? 'Remove from Favorites' : 'Your favorite song here'}
                </button>
                
                {/* Link to /savemark */}
                <form action="">

                    <Link 
                    to={`/savemark`} 
                    className="flex items-center space-x-1 px-3 py-1 bg-green-700/70 hover:bg-green-600 rounded-full text-white text-sm font-semibold transition-all duration-300 shadow-lg shadow-green-900/50"
                >
                    <i className="fas fa-bookmark"></i>
                    <span>Go to SaveList</span>
                </Link>

                </form>
              
            </div>
        </div>
    );
};

export default Player;