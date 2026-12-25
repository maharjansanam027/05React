import { useState } from "react";
import Decrement from "./Decrement";

function Increment({counts,setCount}){

    
    return(
        <>
            <h3>Children parent Increment {counts}</h3>
            <button onClick={()=>setCount(counts+1)}>Increment</button>
        </>
    )
}

export default Increment;