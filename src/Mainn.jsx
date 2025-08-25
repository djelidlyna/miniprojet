import React, { useState, createContext } from 'react'
import Footer from './Project/Componenets/Footer.jsx'
import Header from './Project/Componenets/Header.jsx'
import Navbar from './Project/Componenets/Navbar.jsx'
import data from './Project/data.js' 
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Project/Componenets/Home.jsx'
import CarDetails from './Project/Componenets/CarDetails.jsx'

// Fournissez une valeur par défaut pour le contexte
const Context = createContext();

function Mainn() {
  const [cars, setCars] = useState(data);
  
  return (
    <Context.Provider value={{ data: cars, setCars }}>
      <BrowserRouter>
        <Header />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/car/:id" element={<CarDetails />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </Context.Provider>
  )
}

export default Mainn
export { Context }