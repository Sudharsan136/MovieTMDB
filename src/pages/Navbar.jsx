
import React,{ useContext } from 'react'
import { Link } from 'react-router-dom'
import { WatchListContext} from '../context/WatchListContext';

const Navbar = () => {
  const {watchlist}= useContext ( WatchListContext)
  return (
    <div className='bg-blue-700 text-white flex justify-between p-8 fixed top-0 w-full z-20'>
      <Link to="/" className='font-bold text-xl'>Movies</Link>
      <Link to="/watchlist" className='text-xl'>Watchlist ({watchlist.length})</Link>
    </div>
  )
}

export default Navbar