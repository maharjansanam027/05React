import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import Increment from './Component/Increment';
import Decrement from './Component/Decrement';

function App(){

    const [count, setCount] = useState(0);
    
    return(
        <>
            <h1>Hello Coder Army Main parent</h1>
            <Increment counts={count} setCount={setCount}/>
            <Decrement counts={count} setCount={setCount}/>
        </>
    )
}



const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App/>)

