import { useState } from "react";
import Decrement from "./Decrement";

function Increment(){

    const [count, setCount] = useState(0);
    return(
        <>
            <h3>Children parent Increment {count}</h3>
            <button onClick={()=>setCount(count+1)}>Increment</button>
            <Decrement/>
        </>
    )
}

export default Increment;