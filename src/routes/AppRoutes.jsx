import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { Home, Login, SignUp, Dashboard, NotFound } from '../pages'
import ProtectedRoute from '../components/ProtectedRoute'
const AppRoutes = () => {
    return (
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/login' element={<Login />} />
            <Route path='/signup' element={<SignUp />} />
            <Route path='/dashboard' element={
                <ProtectedRoute>
                    <Dashboard />
                </ProtectedRoute >
            } />
            <Route path='*' element={<NotFound />} />
        </Routes>
    )
}

export default AppRoutes