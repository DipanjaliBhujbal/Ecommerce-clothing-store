import React from 'react'
import './stylesheet.css'
import { FiShoppingCart, FiUser, FiSearch, FiMail, FiMoon } from "react-icons/fi";
import { Link as ReactRouterLink, useNavigate } from 'react-router-dom'

const NavBar = ({user}) => {
    const history = useNavigate();
    const handleShop = () => {
        if(user){
           history("/cart") 
        }else{
            history("/login")
        }
    }

    const handleUser = () => {
        if(user){
            history("/user") 
        }else{
            history("/login")
        }
    }

    return (
        <div className='bg-image'>
            <div className='NavBar'>
                <ReactRouterLink to="/" className='title' style={{fontSize: '40px', textDecoration: 'none', color: 'white'}}>
                    Formal Wear
                </ReactRouterLink>
                <div className='navMiddle'>
                    <ReactRouterLink to="/business-shirts" className='nav-link' style={{fontSize: '15px', textDecoration: 'none', color: 'white'}}>
                        Business Shirts
                    </ReactRouterLink>
                    <ReactRouterLink to="/blouse-tops" className='nav-link' style={{fontSize: '15px', textDecoration: 'none', color: 'white'}}>
                        Blouse & Tops
                    </ReactRouterLink>
                    <ReactRouterLink to="/dress-pants" className='nav-link' style={{fontSize: '15px', textDecoration: 'none', color: 'white'}}>
                        Dress Pants
                    </ReactRouterLink>
                    <ReactRouterLink to="/skirts-trousers" className='nav-link' style={{fontSize: '15px', textDecoration: 'none', color: 'white'}}>
                        Skirts & Trousers
                    </ReactRouterLink>
                    <ReactRouterLink to="/formal-shoes" className='nav-link' style={{fontSize: '15px', textDecoration: 'none', color: 'white'}}>
                        Formal Shoes
                    </ReactRouterLink>
                    <ReactRouterLink to="/" className='nav-link' style={{fontSize: '15px', textDecoration: 'none', color: 'white'}}>
                        Home
                    </ReactRouterLink>
                </div>
                <div className='navRight'>
                    <button className='nav-button' aria-label='Search database'>
                        <FiSearch style={{opacity: '50%'}} />
                    </button>
                    <button className='nav-button' aria-label='Email'>
                        <FiMail style={{opacity: '50%'}} />
                    </button>
                    <button className='nav-button' aria-label='Theme'>
                        <FiMoon style={{opacity: '50%'}} />
                    </button>
                    <div className='cart-person'>
                        <FiShoppingCart style={{width: '20px', height: '20px'}} onClick={handleShop}/>
                        <FiUser style={{width: '20px', height: '20px'}} onClick={handleUser}/>
                    </div>
                </div>
            </div>
            <div className={'arrows'}>
                <div className={'midddleBody'}>
                    <h1>FORMAL WEAR 2024</h1>
                    <h1>PROFESSIONAL COLLECTION</h1>
                </div>
            </div>
        </div>
    )
}

export default NavBar