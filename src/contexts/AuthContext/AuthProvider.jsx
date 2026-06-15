import React from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth } from '../../firebase/firebase.init.js';
import { GoogleAuthProvider } from "firebase/auth";
import { useEffect } from 'react';



const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {

    const [user, setUser] = React.useState(null);
    const [loading, setLoading] = React.useState(true);


    const registerUser = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);


    }

    const SignInUser = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    }

    const signInWithGoogle = () => {
        setLoading(true);
        return signInWithPopup(auth, googleProvider);
    }


    const logOut = () => {
        setLoading(true);
        return auth.signOut();
    }

    const updateUserProfile = (profile) => {
        return auth.currentUser.updateProfile(profile);
    }

    // observe user auth state change
    useEffect(() => {
        const unsubsribe = auth.onAuthStateChanged(currentUser => {
            setUser(currentUser);
            setLoading(false);
        });
        return () => unsubsribe();

    }, [])

    const authInfo = {
        user,
        loading,
        registerUser,
        SignInUser,
        signInWithGoogle,
        logOut,
        updateUserProfile
    }


    return (
        <AuthContext.Provider value={authInfo} >
            {children}

        </AuthContext.Provider >
    );
};

export default AuthProvider;