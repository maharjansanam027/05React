import { useContext } from "react";
import GlobalContext from "../global";

function D(){

    const {count,setCount} = useContext(GlobalContext);
    return(
        <>
            <h1>Consuming global data {count}</h1>
        </>
    )
}

export default D;