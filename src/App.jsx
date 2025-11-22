import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Root from './component/layout/Root'
import Home from './component/Home'

function App() {


  return (
    <>
      <Routes>
        <Route path='/' element={<Root />}>
          <Route path='/home' element={<Home />}  />
        </Route>
      </Routes>

    </>
  )
}

export default App
