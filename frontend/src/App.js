import React from 'react'
import { BrowserRouter as Router, Routes, Route,  } from "react-router-dom";
import User from './components/User';
import UserDetails from './components/UserDetails';
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/user' element={<User />} />
        <Route path="/users/:id" element={<UserDetails/>} />
      </Routes>
    </Router>
  )
}

export default App
