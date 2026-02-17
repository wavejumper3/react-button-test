import { useState } from 'react'
import MyComponent from './MyComponent'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>You may give him headpats</h1>
        <MyComponent />
    </>
  )
}

export default App
