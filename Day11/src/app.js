import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import A from './Component/A';
import B from './Component/B';
import C from './Component/C';


function App(){

    const [count, setCount] = useState(5);
    
    return(
        <>
            <h1>Problem solving with useContest hook</h1>
            <A count={count} setCount={setCount}/>
            <C/>
        </> 
    )
}



const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App/>)

