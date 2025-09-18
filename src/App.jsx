import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Discount from './pages/Discount'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path='/LandingPage' element={<LandingPage/>}/>
           <Route path='/' element={<Discount/>}/>
      </Routes>
    </>
  )
}

export default App
