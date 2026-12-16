import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'

function Passwordgenerator(){
    const [password, setPassword] = useState("kdhfjdhfdjfh");
    const [length, setLength] = useState(20);
    const [numChanged, setNumChanged] = useState(false);
    const [charChanged, setCharChanged] = useState(false);


    return(
        <div className="container">
            <h1>{password}</h1>
            <div className="down">
                <input type="range" min={5} max={50} value={length} onChange={(e)=>setLength(e.target.value)}/>
                <label>Length ({length})</label>

                <input type="checkbox" defaultChecked={numChanged}/>
                <label>Number</label>
                <input type="checkbox" defaultChecked={charChanged}/>
                <label>Character</label>
            </div>
        </div>
    )
}


const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<Passwordgenerator/>)