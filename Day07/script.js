import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'

function Colourful(){

    const [color, setColor] = useState("black");

    document.body.style.backgroundColor = color;
    console.log("render");
    
    return(
        <div className="color-box">
            <h1>BlackGround Color Changer</h1>
            <button className='red' onClick={()=>setColor("red")}>Red</button>
            <button className='blue' onClick={()=>setColor("blue")}>Blue</button>
            <button className='orange' onClick={()=>setColor("orange")}>Orange</button>
            <button className='pink' onClick={()=>setColor("pink")}>Pink</button>
            <button className='green' onClick={()=>setColor("green")}>Green</button>
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Colourful/>)