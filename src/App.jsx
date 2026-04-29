import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
//import Login from './Login'
import Home from './Components/Home'
import About from './Components/About'
import Contact from './Components/Contact'
import Projects from './Components/Projects'
import Skills from './Components/Skills'

function App() {
  //const [count, setCount] = useState(0)

  return (
    // <div>
    //   <h1>Helloo</h1>
    //   <Login />
    //   <Home/>
    //   <About/>
    //   <Login/>
    //   <Contact/>
    // </div>
    //Fragments 
    <>
    <h1>REACT APP</h1>
    <Home/>
    <About/>
    <Projects/>
    <Skills/>
    <Contact/>
    </>
  )
}

export default App
