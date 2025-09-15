import { useState } from 'react'
import React from 'react'
import './App.css'
import Table from './components/Table'

function App() {
  const [count, setCount] = useState(0)

  return (
    <React.Fragment>
      <div className="container">
        <Form />
        <Table />
      </div>
    </React.Fragment>
  )
}

export default App
