import React from 'react'
import { Container, Row,Button } from 'reactstrap'
import {NavLink, Link} from 'react-router-dom'
import logo from '../../assets/images/logo.png'
import './header.css'


const nav__links=[
    {
        path:'/home',
        display:Home
    },
    {
        path:'#',
        display:'About'
    },
    {
        path:'/tours',
        display:'Tours'
    },
]

const Header = () => {
    return (
    <header className='header'>
        <Container>
            <Row>
                <div className='nav__wrapper d-flex align-items-center justify-content-between'>

                    {/*___________ logo __________ */}
                    <div className='logo'>
                        <img src={logo} alt="#" />
                    </div>
                    {/*__________ logo end________ */}

                    {/*__________ menu start________ */}
                    <div className='navigation'>
                        <ul className='menu d-flex align-item-center gap-5'>
                        {nav__links.map((item,index) => (
                            <li className='nav__item' key={index}>
                                <Navlink to={item.path} className={navClass => navClass.isActive ? 'active__link':''}>{item.display}</Navlink>
                            </li>
                        ))}
                        </ul>
                    </div>
                    {/*__________manu end________ */}

                    <div className='Nav__right d-flex align-items-center gap-4'>
                        <div className='nav__btns d-flex align-items-center gap-4'>
                            <button className='btn secondary__btn'>
                                <link to='/login' >Login </link>
                            </button>
                            <button className='btn primary__btn'>
                                <link to='/register' >Register </link>
                            </button>
                        </div>

                        <span className='mobile__menu'>
                            <i class="ri-menu-line"></i>
                        </span>
                    </div>
                </div>
            </Row>
        </Container>
        </header>
    );
};

export default Header