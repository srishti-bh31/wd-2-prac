import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import LiveInput from './components/LiveInput'
import RoutingApp from './components/RoutingApp'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div>
      <LiveInput />
      <RoutingApp />
     </div>
    </>
  )
}

export default App
