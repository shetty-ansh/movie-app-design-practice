import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


const Card = ({title}) => {

  const[hasLiked , setHasLiked] = useState(false);
  const[clickCount , setClickCount] = useState(0)

  useEffect(() => {
    console.log(`Like button of ${title} has been clicked ${clickCount} times`)
  }, [hasLiked])

  return(
    <div>
    <h1>{title}</h1>
    <button onClick={() => {setHasLiked(!hasLiked)}}>
      {hasLiked ? "💗" : "🤍"}
    </button>
    <button onClick={() => {setClickCount( (prevState) => prevState + 1 )}}>
      {clickCount}
    </button>
    </div>
  )
}

const App = () => {
  return(
    <div>
      <h1>Hello</h1>
      <Card title="Singham"/>
      <Card title="Dabbang"/>
      <Card title="RR"/>
    </div>
  )
}

export default App
