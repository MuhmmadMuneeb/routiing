import React from 'react'
import { Link } from 'react-router-dom'


const Nav = () => {
    return (
        <div>
            <h1>hello i m nav</h1>
            <Link to={"/home"}>
                home

            </Link>
        </div>
    )
}

export default Nav
