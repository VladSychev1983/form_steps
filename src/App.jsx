import React from 'react'
import './App.css'
import Table from './components/Table'
import Form from './components/Form'

function App() {
  return (
    <React.Fragment>
      <div className="container">
        <div className="form-wrap">
        <Form />
        </div>
        <div className="table-wrap">
        <Table />
        </div>
      </div>
    </React.Fragment>
  )
}

export default App
