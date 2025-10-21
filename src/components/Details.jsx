
import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
// Note: 'Link' icon is renamed to 'ExternalLink' for clarity and to avoid conflict if React Router's Link were used here.
import { Music, Loader2, Trash2, ArrowLeft, Disc3, Headphones, ExternalLink, Calendar, Clock, GitFork } from 'lucide-react'; 
import { useSongData } from '../context/SongContext';
import { useUser } from '../context/UserContext';

const API_BASE_URL = 'https://song-ac7l.onrender.com/api/song'; // Adjust this to your actual backend URL

const Details = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [songDetails, setSongDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const { isAuthenticated, user } = useUser();
    const { fetchSongs } = useSongData();

    const fetchSongDetails = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.get(`${API_BASE_URL}/get/${id}`);
            if (response.data) {
                setSongDetails(response.data);
            } else {
                setError("Song not found.");
            }
        } catch (err) {
            console.error("Error fetching song details:", err);
            setError("Failed to load song details. Please try again.");
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchSongDetails();
    }, [fetchSongDetails]);

    const handleDelete = async () => {
        if (!window.confirm("Are you sure you want to delete this song? This action cannot be undone.")) {
            return;
        }

        setIsDeleting(true);
        setError(null);

        try {
            await axios.delete(`${API_BASE_URL}/delete/${id}`);
            if (fetchSongs) {
                await fetchSongs();
            }
            alert("Song deleted successfully! 🎉");
            navigate('/');
        } catch (err) {
            console.error("Error deleting song:", err);
            setError("Failed to delete song. Check console for details.");
            setIsDeleting(false);
        }
    };

    const isAdmin = user && user.role === 'admin';

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen bg-gray-900 text-green-400">
                <Loader2 className="h-8 w-8 animate-spin mr-3" />
                <p className="text-xl">Spinning up the details...</p>
            </div>
        );
    }

    if (error || !songDetails) {
        return (
            <div className="p-8 bg-gray-900 min-h-screen text-center">
                <p className="text-2xl text-red-500 mb-6">{error || "Song details are unavailable."} 🙁</p>
                <button 
                    onClick={() => navigate('/')} 
                    className="flex items-center mx-auto text-green-400 border border-green-500/50 px-4 py-2 rounded-lg hover:bg-green-700/30 transition-colors"
                >
                    <ArrowLeft className="h-5 w-5 mr-1" /> Back to Playlist
                </button>
            </div>
        );
    }

    const { title, artist, album, genre, duration, year, audioUrl, imageUrl } = songDetails;

    // Helper for formatting duration (if stored as seconds)
    const formatDuration = (seconds) => {
        if (!seconds) return 'N/A';
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}m ${remainingSeconds.toString().padStart(2, '0')}s`;
    };


    return (
        <div className="p-4 md:p-8 lg:p-12 bg-gray-900 min-h-screen text-white">
            <button 
                onClick={() => navigate(-1)} 
                className="mb-8 flex items-center text-green-400 hover:text-green-300 transition-colors"
            >
                <ArrowLeft className="h-5 w-5 mr-1" /> Back to List
            </button>
            
            <div className="max-w-5xl mx-auto bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-gray-700">
                
                {/* Header Section (Hero with Album Art) */}
                <div className="relative p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 bg-gray-900 border-b border-gray-700">
                    
                    {/* Floating Album Art (More prominent) */}
                    <img 
                        src={imageUrl || "https://placehold.co/150x150/10B981/ffffff?text=♫"} 
                        alt={`${title} cover`} 
                        className="w-40 h-40 object-cover rounded-xl shadow-2xl flex-shrink-0 border-4 border-gray-700"
                    />

                    {/* Title and Artist */}
                    <div className="md:flex-grow text-center md:text-left pt-4 md:pt-0">
                        <p className="text-sm font-medium text-green-400 uppercase tracking-widest mb-1">Now Spinning</p>
                        <h1 className="text-5xl md:text-6xl font-extrabold leading-none text-white mb-2">{title}</h1>
                        <p className="text-2xl text-green-300 font-semibold">{artist}</p>
                    </div>

                    {/* Visual Disc Spinner */}
                    <Disc3 className="w-12 h-12 text-green-500 animate-[spin_10s_linear_infinite] flex-shrink-0 hidden md:block" />
                </div>

                {/* Main Content */}
                <div className="p-6 md:p-8 space-y-8">

                    {/* Audio Player Section */}
                    {audioUrl ? (
                        <div className="p-4 bg-gray-700 rounded-xl shadow-inner border border-gray-600">
                            <h3 className="text-xl font-bold mb-3 text-green-400 flex items-center">
                                <Headphones className="w-6 h-6 mr-2" /> Listen Now
                            </h3>
                            {/* Standard HTML5 Audio Element with custom Tailwind for darker look */}
                            <audio 
                                controls 
                                src={audioUrl} 
                                className="w-full rounded-lg bg-gray-900 text-white" 
                                controlsList="nodownload" // Optional: hides download button in some browsers
                            >
                                Your browser does not support the audio element.
                            </audio>
                        </div>
                    ) : (
                        <div className="p-4 bg-yellow-900/50 text-yellow-300 rounded-lg border border-yellow-700">
                            Audio file link is not available for this song. 🚧
                        </div>
                    )}
                    
                    {/* Track Information Grid */}
                    <div>
                        <h2 className="text-2xl font-bold border-b border-gray-700 pb-3 mb-4 text-green-400 flex items-center">
                            <Music className="w-6 h-6 mr-2" /> Metadata
                        </h2>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-gray-700 rounded-xl overflow-hidden text-lg">
                            <DetailItem label="Album" value={album || 'N/A'} icon={Disc3} isEven={false} />
                            <DetailItem label="Genre" value={genre || 'N/A'} icon={GitFork} isEven={true} />
                            <DetailItem label="Duration" value={formatDuration(duration)} icon={Clock} isEven={false} /> 
                            <DetailItem label="Release Year" value={year || 'N/A'} icon={Calendar} isEven={true} />
                        </div>
                    </div>

                    {/* Action Links */}
                    {audioUrl && (
                        <div className="pt-6 border-t border-gray-700">
                            <a 
                                href={audioUrl} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="inline-flex items-center text-green-400 hover:text-green-300 font-medium transition-colors border border-green-500/50 px-4 py-2 rounded-lg hover:bg-green-700/30"
                            >
                                <ExternalLink className="w-5 h-5 mr-2" /> Direct Audio File Link
                            </a>
                        </div>
                    )}
                    
                    {/* Admin Actions */}
                    {isAuthenticated && isAdmin && (
                        <div className="pt-6 border-t border-red-800">
                            <h3 className="text-xl font-semibold text-red-400 mb-3">⚠️ Admin Actions</h3>
                            <button
                                onClick={handleDelete}
                                disabled={isDeleting}
                                className={`
                                    flex items-center px-6 py-3 rounded-full font-bold transition-all duration-300 shadow-lg
                                    ${isDeleting 
                                        ? 'bg-red-900 text-red-300 cursor-not-allowed opacity-70' 
                                        : 'bg-red-600 hover:bg-red-700 text-white hover:shadow-red-500/50'
                                    }
                                `}
                            >
                                {isDeleting ? (
                                    <>
                                        <Loader2 className="h-5 w-5 mr-2 animate-spin" /> Deleting...
                                    </>
                                ) : (
                                    <>
                                        <Trash2 className="h-5 w-5 mr-2" /> DELETE SONG PERMANENTLY
                                    </>
                                )}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

// Enhanced reusable component for detail rows
// Accept an icon prop and use alternating background colors
const DetailItem = ({ label, value, icon: Icon, isEven }) => (
    <div className={`p-4 ${isEven ? 'bg-gray-700/50' : 'bg-gray-700/30'}`}>
        <span className="flex items-center text-gray-400 text-xs uppercase tracking-widest mb-1">
            {Icon && <Icon className="w-4 h-4 mr-2 text-green-500" />}
            {label}
        </span>
        <span className="block font-extrabold text-xl text-white">{value}</span>
    </div>
);

export default Details;

