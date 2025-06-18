import React, { use } from 'react'
import { AuthContext } from './AuthProvider'
import { Navigate, useLocation } from 'react-router';

const PrivateRoutes = ({children}) => {
    const {user}=use(AuthContext);
    const location=useLocation();
     if(user && user?.email){
        return children 
     }else{
        return <Navigate state={location.pathname} to='/login'></Navigate>
     }
}

export default PrivateRoutes
