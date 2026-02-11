import React, { useEffect, useState } from 'react'
import MovieCard from './MovieCard'
import Page from './page'
import axios from 'axios'

function Movie({handleAddToWatchList, handleRemoveFromWatchList, watchlist }) {
    const [movies, setMovies] = useState([])
    const [pageNo, setPage] = useState(1)
    useEffect(() => {
        axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=6e556a9163adf0354fbdefe16bbd9ed5&language=en-US&page=${pageNo}`).then(function (res) {
            setMovies(res.data.results)
        })

    }
    )
    const handlePrev = () => {
        if (pageNo == 1) {
            setPage(1)
        }
        else {
            setPage(pageNo - 1)
        }
    }
    const handleNext = () => {
        setPage(pageNo + 1)
    }
    return (
        <div className='moviediv'>
            <div className='trendmoviediv'>Trending Movies</div>
            <div className='moviecarddiv'>

                {movies.map((movieObj) => {
                    return <MovieCard key={movieObj.id} movieObj={movieObj} handleAddToWatchList={handleAddToWatchList} handleRemoveFromWatchList={handleRemoveFromWatchList} watchlist={watchlist} poster_path={movieObj.poster_path} name={movieObj.original_title} />
                })}

            </div>
            <Page pageNo={pageNo} handleNext={handleNext} handlePrev={handlePrev} />
        </div>
    )

}

export default Movie