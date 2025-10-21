
import React from 'react'
import SongList from '../component/SongList'
import Sidebar from '../component/Sidebar'
import Player from '../component/Player'

function Home() {
  return (
    <div>
        <div className="bg-black">
        <div className='bg-black'>
         <Sidebar/>
          <main className='flex items-center justify-center'> 
            <div className="flex min-h-screen  w-[600px]">
              <SongList/>
            </div>
          </main>
        </div>
           <Player/>
         </div>
    </div>
  )
}

export default Home
