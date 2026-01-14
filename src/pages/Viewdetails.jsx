import React from 'react'
import { useParams } from 'react-router-dom'
function Viewdetails() {
  const {id} = useParams()
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <p className="w-[300px] h-[300px] rounded shadow-xl text-2xl font-bold flex justify-center items-center">View Details {id}</p>
      <button className="mt-10">Back</button>
    </div>
  )
}

export default Viewdetails