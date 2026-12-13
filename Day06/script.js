import React from 'react'
import ReactDOM from 'react-dom/client'


function Counter(){
    return(
        <div className="counter">
            <h1 className='head'>Count is </h1>
            <button className='increment'>Increment</button>
            <button className='decrement'>Decrement</button>
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"))

root.render(<Counter/>)