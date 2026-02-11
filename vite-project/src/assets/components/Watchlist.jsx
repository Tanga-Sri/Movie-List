import React, { useEffect, useState } from 'react'
import genreids from '../../Utility/genre'

function Watchlist({ watchlist, setWatchlist, handleRemoveFromWatchList,moviObj }) {
    const [search, setSearch] = useState('')
    const [genreList, setGenreList] = useState(['All Genres'])
    const [currgenre, setCurrGenre] = useState('All Genres')
    let handleSearch = (e) => {
        setSearch(e.target.value)
    }
    let sortIncreasing = () => {
        let sortedIncrease = watchlist.sort((movieA, movieB) => {
            return movieA.vote_average - movieB.vote_average
        })
        setWatchlist([...sortedIncrease])
    }
    let sortDecreasing = () => {
        let sortedDecrease = watchlist.sort((movieA, movieB) => {
            return movieB.vote_average - movieA.vote_average
        })
        setWatchlist([...sortedDecrease])
    }
    let handleFilter = (genre) => {
        setCurrGenre(genre)
    }
    useEffect(() => {
        let temp = watchlist.map((movieObj) => {
            return genreids[movieObj.genre_ids[0]]
        })
        temp = new Set(temp)
        setGenreList(['All Genres', ...temp])
    }, [watchlist])
    return (
        <>
            <div className='watchlistupper'>
                {genreList.map((genre) => {
                    return <div  onClick={() => handleFilter(genre)} className={currgenre == genre ? 'actions' : 'gray'}>{genre}</div>

                })}




            </div>

            <div className='moviesearch'>
                <input onChange={handleSearch} value={search} type='text' placeholder='search here for movies' className='searchbar' />
            </div>
            <div className='table'>
                <table className='tabledecor'>
                    <thead className='thead'>
                        <tr>
                            <th>Name</th>
                            <th className='Rate'>
                                <div onClick={sortIncreasing} className='ratingarrows'><i className="fa-solid fa-arrow-up"></i></div>
                                <div className='ratingarrows'>Ratings</div>
                                <div onClick={sortDecreasing} className='ratingarrows'><i className="fa-solid fa-arrow-down"></i></div>
                            </th>
                            <th>Popularity</th>
                            <th>genre</th>
                        </tr>
                    </thead>
                    <tbody>

                        {watchlist.filter((movieObj) => {
                            if (currgenre == 'All Genres') {
                                return true
                            }
                            else {
                                return genreids[movieObj.genre_ids[0]] == currgenre
                            }
                        }).filter((movieObj) => {
                            return movieObj.title.toLowerCase().includes(search.toLocaleLowerCase())
                        }).map((movieObj) => {
                            return <tr className='tr'>
                                <td className='td'>
                                    <img className='watchimg' src={`https://image.tmdb.org/t/p/original/${movieObj.poster_path}`} />

                                    <div className='moviename'>{movieObj.title}</div>
                                </td>
                                <td>{movieObj.vote_average}</td>
                                <td>{movieObj.popularity}</td>
                                <td>{genreids[movieObj.genre_ids[0]]}</td>
                                <td className='delete' onClick={() => handleRemoveFromWatchList(movieObj)}>Delete</td>
                            </tr>

                        })}



                    </tbody>
                </table>
            </div>
        </>



    )

}

export default Watchlist