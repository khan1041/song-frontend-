


import React from 'react'
import { useUser } from '../context/UserContext'

function ShowData({item}) {
     const {user}=useUser()
   
        const data=item?.isSved?.includes(user?._id)||false
        console.log(data)
  return (
    <div>
      
    </div>
  )
}

export default ShowData
