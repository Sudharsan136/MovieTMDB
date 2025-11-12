import React, { useEffect, useState } from 'react'
import Movicard from '../components/Movicard'


const Home = () => {
 const [movies,setMovies]=useState([])
 const [page,setPage]=useState(1)
 const[search,setSearch]=useState("")


useEffect(()=>{

let url=`https://api.themoviedb.org/3/movie/popular?page=${page}&api_key=4649e4e823552a5202f505768a93771d`;

 if(search){
  url=`https://api.themoviedb.org/3/search/movie?query=${search}&api_key=4649e4e823552a5202f505768a93771d`;
 }


 fetch(url)
  .then((res) => res.json())
 .then((data)=>{setMovies(data.results)
  console.log(data.results)
 })

}, [page, search]);


  return (
    <div className='pt-32'>
      <input placeholder='enter your movie' className='border border-black p-2 bg-gray-500 rounded w-3/4  translate-x-1/2 md:w-1/2 opacity-80 backdrop-blur-md z-10 fixed' onChange={(e)=>setSearch(e.target.value)}></input>
      <div className="movie-container grid grid-cols-3 mt-20 gap-8  ">
        {movies.map((movies, index) => {
          return <Movicard key={index} movie={movies}/>
        })}

      </div>
      <div className="movie-pagination flex justify-between mt-5">
        <button className='bg-blue-500 p-2 border rounded text-white' disabled={page==1} onClick={()=>{setPage(page-1)}}>Prev</button>
        <button  className='bg-blue-500 p-2 border rounded text-white' onClick={()=>{setPage(page+1)}}>Next</button>
      </div>
    </div>
  )
}

export default Home