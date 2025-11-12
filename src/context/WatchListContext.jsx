import { createContext, useState,useEffect} from "react";

export const WatchListContext = createContext(null);

export const WatchListProvider = ({children})=>{

    const [watchlist,setWatchlist]= useState([]);
    const [genrelist,setGenrelist]=useState([]);

    useEffect(()=>{
        let url=`https://api.themoviedb.org/3/genre/movie/list?api_key=4649e4e823552a5202f505768a93771d`;

     fetch(url)
      .then((res) => res.json())
     .then((data) => setGenrelist(data.genres || []));
    }, []);
    

    const toggleWatchlist = (movie)=>{
        const index = watchlist.findIndex((m)=> m.id===movie.id);

        if (index===-1){
            setWatchlist([...watchlist,movie]);
        }
        else{
            setWatchlist([
                ...watchlist.slice(0,index),
                ...watchlist.slice(index+1)
            ]);
        }
    }
    console.log("watchlist",watchlist)

    return (
       <WatchListContext.Provider value={{watchlist, toggleWatchlist, genrelist}}>
        {children}
       </WatchListContext.Provider>
    )
}