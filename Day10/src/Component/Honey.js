import { useEffect, useMemo, useState } from "react";

function Honey(){

    const [count, setCount] = useState(0);
    let honey = 0;

    return(
        <>
            <div className="counter">
                <h1 className="count">Count is {count}</h1>
                <button onClick={()=>setCount(count+1)} className="button">Increment</button>

                <h1 className="count">Useref count is </h1>
                <button className="button" onClick={()=>{
                    honey = honey+1
                    console.log(honey);
                    }}>Increment</button>
            </div>
        </>
    )
}

export default Honey;