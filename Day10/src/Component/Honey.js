import { useRef, useState } from "react";

function Honey(){

    const [count, setCount] = useState(0);
    let honey = useRef(count);
    

    return(
        <>
            <div className="counter">
                <h1 className="count">Count is {count}</h1>
                <button onClick={()=>setCount(count+1)} className="button">Increment</button>

                <h1 className="count">Useref count is {honey.current}</h1>
                <button className="button" onClick={()=>{
                    honey.current = honey.current+1
                    console.log(honey.current);
                    }}>Increment</button>
            </div>
        </>
    )
}

export default Honey;