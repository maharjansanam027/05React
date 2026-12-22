import { useState } from "react";

function Stopwatch(){

    const [time, setTime] = useState(0);

    function start(){

        setInterval(() => {
            setTime(prevTime=>prevTime+1)
            console.log(time);
            
        }, 1000);

    }
    function stop(){

    }
    function reset(){

    }
    return(
        <>
            <h1 className="heading">Stopwatch is : {time}</h1>
            <button className="button" onClick={start}>Start</button>
            <br /><br />
            <button className="button" onClick={stop}>Stop</button>
            <br /><br />
            <button className="button" onClick={reset}>Reset</button>

        </>
    )
}

export default Stopwatch;