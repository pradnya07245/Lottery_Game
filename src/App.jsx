import { useState } from 'react';
import './App.css';
import Lottery from './Lottery';
import { Sum } from './helper';
 

function App() {
  return (
    <div>
      
      <Lottery n={3} winningSum={15}/>
      {/* <Ticket ticket={[0, 1, 2]}/> */}
      
    </div>
  )
}

export default App
