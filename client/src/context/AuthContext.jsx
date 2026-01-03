import React, { createContext, useContext, useEffect, useState } from "react";
import {
    signInWithPopup,
    signOut,
    onAuthStateChanged,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile
} from "firebase/auth";
import { auth, googleProvider } from "../firebase";
import axios from "axios";

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const signup = async (email, password, name) => {
        try {
            const result = await createUserWithEmailAndPassword(auth, email, password);
            const user = result.user;

            // Update profile with name
            await updateProfile(user, {
                displayName: name,
                photoURL: `https://ui-avatars.com/api/?name=${name}&background=random`
            });

            // Sync with backend
            await syncUser(user, 'email');
            return user;
        } catch (error) {
            console.error("Signup Failed", error);
            throw error;
        }
    };

    const loginWithEmail = async (email, password) => {
        try {
            const result = await signInWithEmailAndPassword(auth, email, password);
            const user = result.user;
            await syncUser(user, 'email');
            return user;
        } catch (error) {
            console.error("Login Failed", error);
            throw error;
        }
    };

    const loginWithGoogle = async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;
            await syncUser(user, 'google');
            return user;
        } catch (error) {
            console.error("Google Login Failed", error);
            throw error;
        }
    };

    const syncUser = async (user, provider) => {
        try {
            await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/sync`, {
                googleId: user.uid,
                email: user.email,
                displayName: user.displayName || 'User',
                photoURL: user.photoURL,
                provider: provider
            });
        } catch (err) {
            console.error("Backend Sync Failed", err);
        }
    }

    const logout = async () => {
        await signOut(auth);
        setCurrentUser(null);
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            setCurrentUser(user);
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const value = {
        currentUser,
        signup,
        loginWithEmail,
        loginWithGoogle,
        logout,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
