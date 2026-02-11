import React from 'react'
import {Link} from 'react-router-dom'




function NavBar() {
    return (
        <div className='navdiv'>
            <img className="navbarimg" src="https://t4.ftcdn.net/jpg/06/29/11/19/360_F_629111921_oWrJ6xzF4jc4lrejmZEnXOYWfNpXC8xl.jpg" alt=" "/>
            <Link to='/' className='movieli'>Movie</Link>
            <Link to='/watchlist' className='watchlistli'>Watchlist</Link>
        </div>
     
    )
}

export default NavBar