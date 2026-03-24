import React from "react"; 
import {Routes, Route , Navigate} from 'react-router-dom'

import Home from '../pages/Home';
import Tours from "../pages/Tours";
import TourDetails from "../pages/TourDetails";
import Login from "../pages/Login";
import Register from "../pages/Register";
import SearchResultList from "../pages/SearchResultList";

const Router = () => {
    return(
        <Routes>
            <Routes path='/' element={<Navigate to='/home'/>} />
            <Router path='/home' element={<Home/>}/>
            <Router path='/tours' element={<Tours/>}/>
            <Router path='/tours/:is' element={<TourDetails/>}/>
            <Router path='/login' element={<Login/>}/>
            <Router path='/register' element={<Register/>}/>
            <Router path='/tours/search' element={<SearchResultList/>}/>
        </Routes> 
    )
};

export default Router;