import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './pages/Navbar'
import Home from './pages/Home'

import {WatchListProvider} from './context/WatchListContext'
import Watchlist from './pages/Watchlist'

function App() {


  return (
    <>
      <WatchListProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/watchlist' element={<Watchlist />} />
          </Routes>
        </BrowserRouter>
        </WatchListProvider>
       
      
    </>
  )
}

export default App
