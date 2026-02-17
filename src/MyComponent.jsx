import { useState } from 'react'
import './my-component.css'
import myBeloved from './assets/picture.png'

export default function MyComponent() {
  const [presses, setCount] = useState(0)

  return (
    <div className="my-component">
      <button onClick={() => setCount(presses + 1)}>
	<img src={myBeloved}></img>
      </button>
      <p>
        Pressed: {presses}
      </p>
    </div>
  )
}

