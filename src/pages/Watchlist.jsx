import React, { useContext, useState } from 'react'
import Genre from '../components/Genre'
import Movicard from '../components/Movicard'
import { WatchListContext } from '../context/WatchListContext'

const Watchlist = () => {
  const{watchlist, genrelist}=useContext( WatchListContext)
  const [search,setSearch]= useState("");
  const [selectedgenre,setSelectedgenre]= useState("")

  const filtermovies = watchlist.filter((movie) =>
      movie.title.toLowerCase().includes(search.toLowerCase()) ||
    movie.overview.toLowerCase().includes(search.toLowerCase())
  ).filter((movie) =>{
    return !selectedgenre || movie.genre_ids.includes (Number(selectedgenre));
  });

  return (
   <div className='pt-32'>
       <input placeholder='enter your movie' className='border border-black p-2 bg-gray-500 rounded w-3/4  translate-x-1/2 md:w-1/2 opacity-80 backdrop-blur-md z-10 fixed' onChange={(e)=> setSearch(e.target.value)}></input>
       <div className='mt-14 flex justify-center'> <Genre genrelist={genrelist} setSelectedgenre={setSelectedgenre}/></div>
       
         <div className="movie-container grid grid-cols-3 mt-20 gap-8  ">
        {filtermovies.map((movies, index) => {
          return <Movicard key={index} movie={movies}/>
        })}

      </div>
      
    </div>
  )
}

export default Watchlist