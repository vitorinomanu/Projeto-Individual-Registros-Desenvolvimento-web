import React from 'react'
import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Register from './pages/Register'
import Confirmation from './pages/Confirmation'
import Records from './pages/Records'
import { createGlobalStyle } from 'styled-components'

const Global = createGlobalStyle`
  *{ box-sizing: border-box; }
  body{ margin:0; font-family: Inter, system-ui, -apple-system, 'Segoe UI', Roboto, Arial; background:#fff; color:#111; }
  a{ color:inherit; text-decoration:none; }
`

export default function App(){
  return (
    <>
      <Global />
      <NavBar />
      <main style={{maxWidth:1000, margin:'24px auto', padding:'0 16px'}}>
        <Routes>
          <Route path='/' element={<Register />} />
          <Route path='/confirmacao' element={<Confirmation />} />
          <Route path='/registros' element={<Records />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}