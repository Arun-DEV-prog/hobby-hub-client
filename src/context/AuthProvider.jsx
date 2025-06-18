import React, { createContext, useEffect, useState } from 'react'
import { getAuth, createUserWithEmailAndPassword, signInWithPopup,GoogleAuthProvider, signInWithEmailAndPassword, signOut, onAuthStateChanged  } from "firebase/auth";
import { app } from '../../firebase.config';

export const AuthContext=createContext();
const auth=getAuth(app)
const AuthProvider = ({children}) => {
  const [user,setUser]=useState(null);
  useEffect(()=>{
    const unSubscribe=onAuthStateChanged(auth,(currentUser)=>{
      setUser(currentUser);
    });
     return ()=>{
       unSubscribe();
     }
  },[])
  const signIn=(email,password)=>{
     return signInWithEmailAndPassword(auth,email,password)
  }
  const logOut=()=>{
     return signOut(auth);
  }
  const signUp=(email,password)=>{
     return createUserWithEmailAndPassword(auth,email,password)
  }

  const provider=new GoogleAuthProvider();
  const googleLogin=()=>{
    return signInWithPopup(auth,provider);
  }
  
  const userData={
    user,
    setUser,
    signIn,
    googleLogin,
    signUp,
    logOut
  }
  return (
    <AuthContext.Provider value={userData}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
