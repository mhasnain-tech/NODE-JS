import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Signup from './auth/Signup.jsx';
import Login from './auth/Login.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';

const App = () => {
  return (
<div>

    <BrowserRouter>
    <Navbar />
    <Routes>
     
     <Route path="/" element=""/>
     <Route path="/users" element={<ProtectedRoute><h1>Hello From the server</h1></ProtectedRoute>}/>     
     <Route path="/signup" element={<Signup />}/>
     <Route path="/login" element={<Login />}/>
    </Routes>
    </BrowserRouter>
</div>
  )
}

export default App
