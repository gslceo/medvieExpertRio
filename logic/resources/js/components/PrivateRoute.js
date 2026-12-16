import React from "react";
import LandingPage from '../pages/LandingPage';

export const PrivateRoute = ({children})=>{ 
    return( 
        (localStorage.getItem('isOn')=='true') ? children : <LandingPage/> );   
}  
