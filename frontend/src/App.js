import React from 'react'
import { BrowserRouter as Router, Routes, Route,  } from "react-router-dom";
import User from './components/User';
import UserDetails from './components/UserDetails';
import Orders from './components/Orders';
import Products from './components/Products';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/user' element={<User />} />
        <Route path="/users/:id" element={<UserDetails/>} />
        <Route path='/products' element={<Products/>} />
        <Route path='/orders' element={<Orders />} />
      </Routes>
    </Router>
  )
}

export default App
