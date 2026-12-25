import { useContext } from "react";
import GlobalContext from "../global";

function B(){

    
    const data = useContext(GlobalContext)
    return(
        <>
            <h1>This is B group. count {data.count}</h1>
            <button onClick={()=>data.setCount(data.count-1)}>decre</button>
        </>
    )
}

export default B;