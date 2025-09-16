import { useState } from 'react'
import './App.css'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <h1>Привет, Андрей! Это React ⚛️</h1>
      <p>Твоя первая кнопка-счётчик:</p>
      <button onClick={() => setCount(c => c + 1)}>
        Нажато: {count}
      </button>
    </div>
  )
}
