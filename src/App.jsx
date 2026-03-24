import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { ImagesComp } from './components/images_comp/images_comp'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>CM NARA CHANDRABAU NAIDU</h1>
      <ImagesComp/> 
    </>
  )
}

export default App
