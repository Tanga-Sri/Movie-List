import React from 'react'

function MovieCard({ poster_path, name, handleAddToWatchList, movieObj, handleRemoveFromWatchList, watchlist }) {

    function doesContain(movieObj){
        for(let i=0;i<watchlist.length;i++){
            if(watchlist[i].id == movieObj.id){
                return true
            }
        }
        return false

    }

    return (
        <div
            className="imagemovie"
            style={{
                backgroundImage:
                    `url(https://image.tmdb.org/t/p/original/${poster_path})`,

            }}>
                {doesContain(movieObj)?(
                    <div onClick={()=>handleRemoveFromWatchList(movieObj)} className='emoji'>&#10060;</div>
                    ):(
                    <div 
                    onClick={() => handleAddToWatchList(movieObj)} className='emoji'>
                    &#128525;
                    </div>
                    )
                  }
         
               
            <div className='MovieName'>{name}</div>

        </div>
    )
}
export default MovieCard