import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import { useEffect, useState } from 'react'
import NavBar from './assets/components/NavBar'
import Movie from './assets/components/Movie'
import Watchlist from './assets/components/Watchlist'
import Banner from './assets/components/Banner'

function App() {
  let [watchlist, setWatchlist] = useState([])


  let handleAddToWatchList = (movieObj) => {
    let newWatchList = [...watchlist, movieObj]
    localStorage.setItem('moviesApp',JSON.stringify(newWatchList))
    setWatchlist(newWatchList)
    console.log(newWatchList)
  }

  let handleRemoveFromWatchList = (movieObj) => {
    let filteredWatchList = watchlist.filter((movie) => {
      return movie.id != movieObj.id
    })
    localStorage.setItem('moviesApp',JSON.stringify(filteredWatchList))
    setWatchlist(filteredWatchList)
  }
  useEffect(()=>{
    let moviesFromLocalStorage=localStorage.getItem('moviesApp')
      if(!moviesFromLocalStorage){
        return
      }
      setWatchlist(JSON.parse(moviesFromLocalStorage))
  
  },[])
  return (
    <>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<>  <Banner /> <Movie watchlist={watchlist}  handleAddToWatchList={handleAddToWatchList} handleRemoveFromWatchList={handleRemoveFromWatchList} /> </>} />
          <Route path="/watchlist" element={<Watchlist watchlist={watchlist} setWatchlist={setWatchlist} handleRemoveFromWatchList={handleRemoveFromWatchList}/>} />
        </Routes>
      </BrowserRouter>

    </>

  )


}


export default App

