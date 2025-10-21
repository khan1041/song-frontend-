
import React, { useState, useEffect } from 'react';
// Changed path assumption to a more generic, single-level up import
// Assuming UserContext is available at a common entry point like 'context/UserContext' or directly in the parent directory
import { useUser } from '../context/UserContext'; 
import { ArrowLeft, RefreshCw, Bookmark, Loader2, Music } from 'lucide-react'; 
import { Link } from 'react-router-dom';

// --- Skeleton Card Component ---
const SkeletonCard = () => (
    <div className="bg-gray-900 rounded-xl shadow-xl p-0 animate-pulse border border-indigo-600/50">
        <div className="h-48 bg-gray-700 rounded-t-xl"></div>
        <div className="p-4 space-y-3">
            <div className="h-4 bg-gray-600 rounded w-3/4"></div>
            <div className="h-4 bg-gray-700 rounded w-1/2"></div>
            <div className="h-10 bg-gray-700 rounded-full mt-4"></div>
        </div>
    </div>
);

// --- SaveMark Component with Enhanced Tailwind CSS (Dark Theme) ---
function SaveMark({ onBackClick }) {
    // Note: If 'context/UserContext' still fails, the user may need to provide the exact file structure.
    const { user, fetchUserProfile } = useUser(); 
    
    // Safely default to an empty array.
    const saveMarks = user?.saveMark || [];

    // Local loading state for refresh action only
    const [isRefreshing, setIsRefreshing] = useState(false);

    // Placeholder for back button action
    const handleBackClick = () => {
        if (onBackClick) {
            onBackClick();
        } else {
            console.log('Navigating back to Home/previous page...');
        }
    };
    
    // Handle manual refresh
    const handleRefresh = async (e) => {
        // Prevent default form submission/page reload if this button were part of an accidental form
        if (e) e.preventDefault(); 
        
        setIsRefreshing(true);
        try {
            // Call the function from UserContext to re-fetch the user profile,
            // which updates the 'user' object and 'saveMark' array.
            await fetchUserProfile();
        } catch (error) {
            console.error("Failed to refresh user profile:", error);
        } finally {
            // Ensure loading state is reset even on error
            setIsRefreshing(false); 
        }
    };
    
    // Check if the initial context loading is complete before deciding on Skeleton or Empty State
    const isInitialLoading = useUser().loading;


    // Show skeleton cards if the global context is loading OR if we are manually refreshing
    if (isInitialLoading || isRefreshing) {
        return (
            <div className="container mx-auto p-4 sm:p-6 lg:p-8 bg-black min-h-screen">
                <div className="flex justify-between items-center mb-10 border-b border-gray-700 pb-4">
                    <div className="h-8 w-32 bg-gray-700 rounded animate-pulse"></div>
                    <div className="h-10 w-48 bg-gray-700 rounded animate-pulse"></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-10">
                    {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
                </div>
            </div>
        );
    }

    // --- Empty State UI (More visually engaging) ---
    if (saveMarks.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 bg-black text-white">
                <Bookmark className="w-16 h-16 text-indigo-500 mb-6 drop-shadow-lg" />
                <h2 className="text-3xl font-extrabold text-white mb-3 tracking-wider">
                    Your Library is Quiet 🤫
                </h2>
                <p className="text-gray-400 text-center max-w-lg mb-8">
                    It looks like you haven't saved any content yet. Mark your favorite songs or albums, and they will appear here instantly!
                </p>
                <Link 
                    to={`/`} 
                    className="flex items-center text-white bg-indigo-600 hover:bg-indigo-700 transition duration-200 py-3 px-6 rounded-full font-bold shadow-lg hover:shadow-indigo-500/50"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" /> Explore Content
                </Link>
            </div>
        );
    }

    // --- Main Content UI (Enhanced styling) ---
    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8 bg-black min-h-screen">
            
            {/* Header Area for Title, Back Button, and Refresh */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 border-b border-gray-700 pb-4">
                
                {/* Left Side: Back and Refresh Button Group */}
                <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                    
                    {/* Back Button */}
                    <Link
                        to={`/`} 
                        onClick={handleBackClick}
                        className="flex items-center text-indigo-400 hover:text-indigo-300 transition duration-200 p-2 rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                        <ArrowLeft className="w-5 h-5 mr-1" />
                        <span className="font-medium text-sm sm:text-base">Go Back</span>
                    </Link>

                    {/* Refresh Button - CORRECTED STRUCTURE */}
                    <form  onSubmit="">
                        <button 
                            type="submit"
                            disabled={isRefreshing}
                            className="flex items-center text-gray-400 hover:text-white transition duration-200 p-2 rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-wait"
                            title="Refresh Saved List"
                        >
                            {isRefreshing ? (
                                 <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <RefreshCw className="w-5 h-5" />
                        )}
                        {/* The span is now correctly a direct child of the button */}
                        
                        <span className="ml-2 hidden sm:inline">{isRefreshing ? 'Updating...' : 'Refresh'}</span> 
                    </button>
                    </form>
                </div>
            
                {/* Right Side: Page Title */}
                <div className="text-right">
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
                        Your Saved Marks
                    </h1>
                    <span className="block text-lg font-light text-indigo-400 mt-1">
                        {saveMarks.length} {saveMarks.length === 1 ? 'item' : 'items'} in your personal list.
                    </span>
                </div>
            </div>

            {/* Grid Container for Saved Items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
                
                {saveMarks.map((item, index) => (
                    <div 
                        key={item.id || index} 
                        className="group bg-gray-900 rounded-xl shadow-2xl hover:shadow-indigo-500/30 transition duration-300 ease-in-out transform hover:-translate-y-2 overflow-hidden border border-indigo-600/50 relative"
                    >
                        
                        {/* Image Section */}
                        <div className="h-48 relative">
                            <img 
                                src={item?.imageUrl || 'placeholder-image.jpg'} 
                                alt={item?.title || "Saved item"} 
                                className="w-full h-full object-cover transition duration-300 group-hover:scale-[1.03]" 
                                loading="lazy"
                            />
                            {/* Gradient Overlay for Title readability */}
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 to-transparent"></div>
                            {/* Icon for saved status */}
                            <Bookmark className="absolute top-3 right-3 w-6 h-6 text-indigo-400 fill-indigo-400/50" />
                        </div>

                        {/* Content Section */}
                        <div className="p-5 pt-3 flex flex-col justify-between">
                            
                            {/* Title color changed to bright white/light gray */}
                            <h2 
                                className="text-xl font-bold text-white mb-2 line-clamp-2"
                                title={item?.title} 
                            >
                                {item?.title || 'Untitled Content'}
                            </h2>
                            <p className="text-sm text-gray-400 mb-4 flex items-center">
                                <Music className="w-4 h-4 mr-1 text-indigo-400"/> 
                                {item?.artist || 'Unknown Artist'}
                            </p>

                            {/* Audio Player and Action Button */}
                            <div className="mt-auto space-y-3"> 
                                <audio 
                                    src={item?.audioUrl} 
                                    controls 
                                    className="w-full h-10 rounded-full" 
                                >
                                    Your browser does not support the audio element.
                                </audio>
                                
                              
                            </div>
                            
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default SaveMark;
