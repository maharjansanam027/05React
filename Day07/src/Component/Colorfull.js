import React, { useEffect, useState } from 'react'


function Colourfull(){

    const [color, setColor] = useState("black");

    // document.body.style.backgroundColor = color;
    console.log("first");
    
    
    useEffect(()=>{
        document.body.style.backgroundColor = color;
        console.log("useEffect Executed");
    },[color])
    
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

export default React.memo(Colourfull);