import React from 'react'
import ReactDOM from 'react-dom/client'

function Colourful(){
    return(
        <div className="color-box">
            <h1>BlackGround Color Changer</h1>
            <button className='red'>Red</button>
            <button className='blue'>Blue</button>
            <button className='orange'>Orange</button>
            <button className='pink'>Pink</button>
            <button className='green'>Green</button>
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Colourful/>)