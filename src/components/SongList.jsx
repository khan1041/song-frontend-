





import React, { useState } from 'react';
import { useSongData } from '../context/SongContext';
import { useUser } from '../context/UserContext';
import { Heart, Music, Loader2, Info } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom'; // useNavigate is imported but not used here, Link is used for navigation
import User from '../../../backend/model/user';

const SongList = () => {
    const [localError, setLocalError] = useState(null);
    const [togglingId, setTogglingId] = useState(null);

    const { songs, loading: songLoading, error: songError, setSelectedSongId, song: currentSong } = useSongData();
    const { isAuthenticated, loading: userLoading, toggleSaveMark, isSongSaved,user } = useUser();
    console.log(isAuthenticated)
console.log(User)
    // The useNavigate hook is correctly impor ted but not needed here since we are using <Link>
    // const navigate = useNavigate(); 
    
    // Handler for heart icon click
    const handleSaveToggle = async (songId, e) => {
        // Prevent the click from triggering the song selection (parent div onClick)
        e.stopPropagation(); 
        setLocalError(null);

        if (!isAuthenticated) {
            setLocalError("Please log in to save songs.");
            return;
        }

        setTogglingId(songId); 
        const isCurrentlySaved = isSongSaved(songId);

        try {
            await toggleSaveMark(songId); 
        } catch (error) {
            const errorMessage = error.message || "Failed to complete save action.";
            setLocalError(`Failed to ${isCurrentlySaved ? 'unsave' : 'save'} song: ${errorMessage}`);
        } finally {
            setTogglingId(null); 
        }
    };

    // NOTE: The previous handleDetailsClick was incorrect. 
    // We are removing it and replacing the placeholder button with the <Link> component inside the map.

    const isLoading = songLoading || userLoading;
    const error = songError || null;

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-full min-h-[300px] p-8 bg-gray-900 rounded-xl shadow-lg">
                <Loader2 className="mr-2 h-8 w-8 text-green-400 animate-spin" />
                <div className="text-lg text-green-400">Loading playlist...</div>
            </div>
        );
    }

    if (error) {
        return <div className="text-center p-8 text-xl font-medium text-red-400 bg-gray-900 rounded-xl shadow-lg">Error loading songs: {error} 🙁</div>;
    }

    return (
        <div>

      {isAuthenticated?<div className="p-4 md:p-6 lg:p-8 bg-gray-900 min-h-full rounded-xl shadow-2xl border border-gray-700">
            <h2 className="text-3xl font-extrabold mb-6 text-green-400 border-b border-gray-700 pb-3 flex items-center">
                <Music className="mr-3 text-green-500" size={28} />
                The Vibe Playlist
            </h2>

            {localError && (
                <div className="p-3 mb-4 bg-red-800 text-red-100 rounded-lg text-sm flex items-center justify-between">
                    <p>{localError}</p>
                    <button onClick={() => setLocalError(null)} className="ml-4 text-sm font-semibold hover:text-white transition-colors">Dismiss</button>
                </div>
            )}

            <div className="space-y-3">
                {songs?.length === 0 ? (
                    <p className="text-gray-400 text-center py-12 text-lg">No songs available. Time to discover some new tracks! 🎧</p>
                ) : (
                    songs?.map((s) => {
                        const saved = isSongSaved(s._id);
                        const isToggling = togglingId === s._id;
                        const isCurrent = currentSong?._id === s._id;
                        const saveMarkdata=s?.isSved?.includes(user?._id)||false
                        console.log(saveMarkdata)
                        return (
                            <div
                                key={s._id}
                                className={`
                                    flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all duration-300
                                    ${isCurrent
                                        ? 'bg-green-700/80 shadow-2xl border border-green-500 transform scale-[1.01] ring-2 ring-green-400'
                                        : 'bg-gray-800 hover:bg-gray-700/70 border border-gray-800 hover:border-green-600/30'
                                    }
                                    ${isToggling ? 'opacity-70' : ''}
                                `}
                                onClick={() => setSelectedSongId(s._id)} 
                            >
                                {/* Song Info */}
                                <div className="flex items-center flex-grow min-w-0 pr-4">
                                    {/* Album Art */}
                                    <img
                                        src={s?.imageUrl || "https://placehold.co/50x50/10B981/ffffff?text=♫"}
                                        alt={s?.title}
                                        className={`w-12 h-12 object-cover rounded-md mr-4 flex-shrink-0 transition-all ${isCurrent ? 'ring-2 ring-white/70' : ''}`}
                                    />
                                    {/* Title & Artist */}
                                    <div className="min-w-0">
                                        <p className="text-base font-bold truncate text-white" title={s?.title}>{s?.title}</p>
                                        <p className={`text-sm truncate ${isCurrent ? 'text-green-200' : 'text-gray-400'}`} title={s?.artist}>{s?.artist}</p>
                                    </div>
                                </div>
                                
                                {/* Actions (Details & Save) */}
                                <div className="flex items-center space-x-2 flex-shrink-0">
                                    
                                    {/* --- Details Button (Implemented with Link) --- */}
                                    <Link
                                        // Update this path if your route is different (e.g., /details/:id)
                                        to={`/details/${s._id}`} 
                                        onClick={(e) => e.stopPropagation()} // Crucial: prevents selecting the song when clicking the link
                                        className={`
                                            p-2 rounded-full transition-colors duration-200
                                            ${isCurrent ? 'text-white hover:bg-green-600' : 'text-gray-400 hover:text-white hover:bg-gray-600/50'}
                                            focus:outline-none focus:ring-2 focus:ring-green-500
                                        `}
                                        title="View Song Details"
                                    >
                                        <Info size={20} />
                                    </Link>
                                    {/* ----------------------------------------------- */}

                                    {/* Save/Unsave Button (Heart) */}
                                    <button
                                        onClick={(e) => handleSaveToggle(s._id, e)}
                                        className={`
                                            p-2 rounded-full transition-all duration-300
                                            ${saved ? 'text-red-500 hover:text-red-400' : 'text-gray-500-400 hover:text-red-500'}
                                            ${isCurrent && !saveMarkdata ? 'text-green-200 hover:text-red-500' : ''}
                                            hover:bg-gray-600/50 focus:outline-none focus:ring-2 focus:ring-red-500
                                            ${isToggling ? 'animate-pulse' : ''}
                                        `}
                                        title={saveMarkdata ? "Unsave Song" : "Save Song"}
                                        disabled={isToggling}
                                    >
                                        {isToggling ? (
                                            <Loader2 className="h-5 w-5 animate-spin" />
                                        ) : (
                                            <Heart  size={20} fill={saveMarkdata ? "currentColor" : "none"} />
                                        )}
                                    </button>
                                </div>
                            </div>
                        )
                    })
                )}
            </div>
        </div>:<div className="text-center p-8 text-xl font-medium text-red-400 bg-gray-900 rounded-xl shadow-lg">Please Login to see the songs 🙁</div>}
    </div>

    );
}

export default SongList;