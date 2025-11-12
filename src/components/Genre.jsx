import React, { useContext } from 'react'

const Genre = ({genrelist,setSelectedgenre}) => {
  
  return (
    <div>
        <select className='bg-gray-900 p-2 opacity-60 backdrop-blur-md text-white mb-4 border rounded' onChange={(e)=> setSelectedgenre(e.target.value)}>
          <option value="">All Genre</option>
           {genrelist.map((genre) =>{
           return (
            <option key={genre} value={genre.id}>{genre.name}
            </option>
           );
           })}
        </select>
    </div>
  )
}

export default Genre