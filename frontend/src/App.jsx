import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/auth/Login'
import Register from './components/auth/Register'
import Routes from './routes/routes'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
      <Routes/>
      <Login/>
      <Register/>
    </>
  )
}

export default App
