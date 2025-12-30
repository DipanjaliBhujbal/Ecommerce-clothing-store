import React from 'react'
import { Link as ReactRouterLink, useNavigate } from 'react-router-dom'
const Header = ({user}) => {
    return (
        <div className='header'>
            <h1>Free Shipping and Returns With a Formal Wear Account</h1>
            
            {!user &&
                <div>
                <ReactRouterLink to="/login" style={{color: 'white', textDecoration: 'none', fontSize: '10px'}}>
                    Login
                </ReactRouterLink>
                {" / "}
                <ReactRouterLink to="/signup" style={{color: 'white', textDecoration: 'none', fontSize: '10px'}}>
                    Create now!
                </ReactRouterLink>
            </div>}
        </div>

    )
}

export default Header