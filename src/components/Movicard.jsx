import React, { useContext } from 'react'
import{ FaHeart, FaRegHeart }from 'react-icons/fa'
import { WatchListContext} from '../context/WatchListContext'

const Movicard = ({movie}) => {
const {toggleWatchlist, watchlist}= useContext( WatchListContext);
console.log("watchlist",watchlist)

const inwatchlist = watchlist.some((m)=>m.id==movie.id);
  return (
    <div className='bg-gray-700 p-2 rounded-lg shadow-md text-white relative'>
      <img src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`} alt={movie.name} className='w-full h-80 object-contain rounded-s'/>
      <h3 className='text-2xl font-bold mt-4'>{movie.title}</h3>
      <p className='text-xl'>{movie.release_date}</p>
      <button className='absolute top-5 right-5 text-xl text-red-500' onClick={()=>toggleWatchlist(movie)}>{inwatchlist?<FaHeart/>:<FaRegHeart/>}</button>
    </div>
  )
}

export default Movicard 