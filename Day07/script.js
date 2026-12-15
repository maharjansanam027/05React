import React, { useEffect, useState } from 'react'
import ReactDOM from 'react-dom/client'
import Colourfull from './src/Component/Colorfull';

function Main(){

    const [count, setCount] = useState(0);

    console.log("Main executed");
    
    
    return(
        <>

        <div className="counter">
            <h1 className='head'>Count is {count}</h1>
            <button className='button' onClick={()=>setCount(count+1)}>Increment</button>
        </div>
        <Colourfull/>
        </>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Main/>)