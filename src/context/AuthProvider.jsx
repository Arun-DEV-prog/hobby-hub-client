import React, { createContext } from 'react'
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { app } from '../../firebase.config';

export const AuthContext=createContext();
const auth=getAuth(app)
const AuthProvider = ({children}) => {
  const signIn=(email,password)=>{
     return createUserWithEmailAndPassword(auth,email,password)
  }
  
  const userData={
    signIn
  }
  return (
    <AuthContext.Provider value={userData}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
