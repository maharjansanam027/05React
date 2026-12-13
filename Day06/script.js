import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'


function Counter(){

    const [count, setCount] = useState(0);

    function Increment(){
        setCount(count+1)
    }

    function Decrement(){
        setCount(count-1)
    }
    return(
        <div className="counter">
            <h1 className='head'>Count is {count}</h1>
            <button className='increment' onClick={Increment}>Increment {count}</button>
            <button className='decrement' onClick={Decrement}>Decrement {count}</button>
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"))

root.render(<Counter/>)