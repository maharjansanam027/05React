import { useRef, useState } from "react";

function Stopwatch(){

    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const internalRef = useRef(null)

    function start(){

        if (!isRunning)
        {
            internalRef.current = setInterval(() => {
            setTime(prevTime=>prevTime+1)
        }, 1000);
    }
    setIsRunning(true);

    }
    function stop(){
        if(isRunning){
            clearInterval(internalRef.current)
            internalRef.current = null;
            setIsRunning(false)
        }
    }
    function reset(){
        clearInterval(internalRef.current)
        internalRef.current = null;
        setTime(0)
    }
    return(
        <>
        <div className="watch">
            <h1 className="heading">Seconds : {time}</h1>
            <button className="button" onClick={start}>Start</button>
            <br /><br />
            <button className="button" onClick={stop}>Stop</button>
            <br /><br />
            <button className="button" onClick={reset}>Reset</button>
        </div>
        </>
    )
}

export default Stopwatch;