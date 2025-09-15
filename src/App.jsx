import React, { useState } from 'react'
import './App.css'
import Table from './components/Table'
import Form from './components/Form'

function App() {
  const [stepsList, setStepsList] = useState([]);

  const editFunc = (id) => {
    console.log('not resolved',id);
  }

  const deleteFunc = (id) => {
    console.log(`delete ${id}`)
    const newArray = stepsList.filter(item => item.id !== id);
    // eslint-disable-next-line no-unused-vars
    setStepsList(prevData => [...newArray]);
  }

  const addRow = (date, distance) => {
    if(date && distance) {
      const newId = stepsList.length > 0 ? Math.max(...stepsList.map(row => row.id)) + 1 : 1;
   
    if(stepsList.length > 0) {
      //смотрим записи с одинаковой датой. 
      const arrayOneDate = stepsList.filter((element) => element.date === `${date}`);
      let sumDistance = 0;
      for (let index = 0; index < arrayOneDate.length; index++) {
        const element = arrayOneDate[index];
        sumDistance += Number(element.distance);
      }
      sumDistance = Number(sumDistance) + Number(distance);
      const arrayOther = stepsList.filter((element) =>element.date !== `${date}`);
      const newRow = { id: newId + 1, 'date': `${date}`, 'distance': `${sumDistance}` };
      // eslint-disable-next-line no-unused-vars
      setStepsList(prevData => [...arrayOther, newRow])
      console.log(sumDistance);
      return
    }
      const newRow = { id: newId, 'date': `${date}`, 'distance': `${distance}` };
      setStepsList(prevData => [ ...prevData, newRow]);
    }
  }
  const onSubmitFunc = (event) => {
    event.preventDefault();
    const date = event.target[0].value;
    const distance =event.target[1].value;
    console.log('Form submitted:', { date, distance });
    addRow(date,distance);
  }
  return (
    <React.Fragment>
      <div className="container">
        <div className="form-wrap">
        <Form onSubmitFunc={onSubmitFunc}/>
        </div>
        <div className="table-wrap">
        <Table stepsList={stepsList} 
        deleteFunc={deleteFunc} 
        editFunc={editFunc}
        />
        </div>
      </div>
    </React.Fragment>
  )
}

export default App
