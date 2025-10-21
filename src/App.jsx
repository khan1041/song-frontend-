

import React, { useState } from 'react';
 import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Details from './components/Details';
import Home from './Home';
import { useUser } from './context/UserContext';
import { useSongData } from './context/SongContext';
import SaveMark from './pages/SaveMark';
const App = () => {

const{user}=useUser()
const{songs}=useSongData()

    return (
       <div>
    <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/details/:id" element={<Details />} />
        <Route path="/savemark" element={<SaveMark />} />
    </Routes>
        </div>
    );
};

export default App;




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
