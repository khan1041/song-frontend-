


import React, { useState } from 'react';
import { useUser } from './context/UserContext';
import AuthForm from './components/AuthFrom';
import SongList from './components/SongList';
import Player from './components/Player';
import { LogOut } from 'lucide-react';
import { useSongData } from './context/SongContext';
 import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Details from './components/Details';

const Home = () => {
  const {songs}=useSongData()
  console.log(songs)
    // This state controls whether the user sees the Login or Register form
    const [authView, setAuthView] = useState('login'); 
    const { isAuthenticated, logout } = useUser();

    return (
        <div className="app-container bg-gray-900 text-white p-4 sm:p-8 lg:p-12">
            <header className="flex justify-between items-center py-4 border-b border-gray-700 mb-8">
                <h1 className="text-3xl font-extrabold text-green-500">MusicFlow 🎧</h1>
                {isAuthenticated ? (
                    <button
                        onClick={logout}
                        className="flex items-center px-4 py-2 bg-red-600 rounded-lg font-semibold hover:bg-red-700 transition"
                    >
                        <LogOut className="mr-2" size={20} /> Logout
                    </button>
                ) : (
                    <div className="flex space-x-2">
                        <button
                            onClick={() => setAuthView('login')}
                            className={`px-4 py-2 rounded-lg font-semibold transition ${authView === 'login' ? 'bg-green-600' : 'bg-gray-700 hover:bg-gray-600'}`}
                        >
                            Login
                        </button>
                        <button
                            onClick={() => setAuthView('register')}
                            className={`px-4 py-2 rounded-lg font-semibold transition ${authView === 'register' ? 'bg-green-600' : 'bg-gray-700 hover:bg-gray-600'}`}
                        >
                            Register
                        </button>
                    </div>
                )}
            </header>

            <div className="flex flex-col lg:flex-row flex-grow gap-8">
                {/* Left Column: Auth / Player */}
                <aside className="w-full lg:w-1/3 flex-shrink-0">
                    <div className="lg:sticky lg:top-8">
                        {/* Show Auth form if not authenticated */}
                        {!isAuthenticated && <AuthForm view={authView} setView={setAuthView} />}
                        {/* Always show the Player */}
                        <Player />
                    </div>
                </aside>

                {/* Right Column: Song List */}
                <main className="w-full lg:w-2/3 flex-grow">
                    <SongList />
                </main>
            </div>
             
<Routes>
  
        <Route path="/details/:id" element={<Details />} />
  </Routes>
        </div>
    );
};

export default Home;




// import { useMemo, useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

// function App() {
//   const{user}=useUser()
//  console.log(user)
//   return (
//     <>
 
// <BrowserRouter>


// </BrowserRouter>
 
 
//     </>
//   )
// }

// export default App
