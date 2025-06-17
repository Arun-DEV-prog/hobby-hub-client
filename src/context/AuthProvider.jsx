import React, { createContext } from 'react'
import { getAuth, createUserWithEmailAndPassword, signInWithPopup,GoogleAuthProvider, signInWithEmailAndPassword  } from "firebase/auth";
import { app } from '../../firebase.config';

export const AuthContext=createContext();
const auth=getAuth(app)
const AuthProvider = ({children}) => {
  const signIn=(email,password)=>{
     return signInWithEmailAndPassword(auth,email,password)
  }
  const signUp=(email,password)=>{
     return createUserWithEmailAndPassword(auth,email,password)
  }
  const provider=new GoogleAuthProvider();
  const googleLogin=()=>{
    return signInWithPopup(auth,provider);
  }
  
  const userData={
    signIn,
    googleLogin,
    signUp
  }
  return (
    <AuthContext.Provider value={userData}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
