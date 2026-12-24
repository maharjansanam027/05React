import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import Increment from './Component/Increment';

function App(){


    const [count, setCount] = useState(0);
    return(
        <>
            <h1>Parent Counter is {count}</h1>
            <Increment counts={count} setCount={setCount}/>
        </>
    )
}



const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App/>)

