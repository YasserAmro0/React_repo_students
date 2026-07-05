import React, { use } from 'react'
import { createContext, useState, useEffect } from 'react'


export const AuthContext = createContext()

const ProviderAuth = ({ children }) => {

    const [user, setUser] = useState(null)
    // first Render 
    useEffect(() => {
        const storedUser = localStorage.getItem('user')
        if (storedUser) {
            setUser(JSON.parse(storedUser))
        }

    }, [])

    const login = (data, token) => {
        localStorage.setItem('user', JSON.stringify(data))
        localStorage.setItem('token', token)

        setUser(data)
    }

    const logout = () => {
        localStorage.removeItem('user')
        localStorage.removeItem('token')
        setUser(null)
    }


    const isAuthenticated = !!user

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
            {children}
        </AuthContext.Provider>
    )
}

export default ProviderAuth