import { useEffect, useMemo, useState } from "react";

function Counter(){

    const [count, setCount] = useState(0);
    // const [result, setResult] = useState("");
    const [fibonumber, setFiboNumber] = useState(0)

function fibonacci(n) {
  if (n < 0) {
    throw new RangeError("n must be a non-negative integer");
  }
  if (n <= 1) {
    return n;
  }
  return fibonacci(n - 1) + fibonacci(n - 2);
}


// let result = useMemo(()=>fibonacci(fibonumber),[fibonumber])

const result = fibonacci(fibonumber);

// useEffect(()=>{
//     setResult(Number(fibonacci(fibonumber)));
// },[fibonumber])

    return(
        <>
            <div className="counter">
                <h1 className="count">Count is {count}</h1>
                <button onClick={()=>setCount(count+1)} className="button">Increment</button>
                <button onClick={()=>setCount(count-1)} className="button">Decrement</button>
            </div>

            <input type="text" className="input" placeholder="type here" value={fibonumber} onChange={(e)=>setFiboNumber(Number(e.target.value))}/>
            <label className="label">Fibo number :{result}</label>
        </>
    )
}

export default Counter;