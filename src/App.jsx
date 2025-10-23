import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import HeaderComp from './Componets/Header/header'
import Footer from './Componets/Footer/Footer'
import Section from './Componets/Section/Section'




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <HeaderComp />

      <Section />
      <Footer />
    </>
  )
}

export default App
