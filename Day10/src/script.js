import React from 'react'
import ReactDOM from 'react-dom/client'
import Stopwatch from './Component/Stopwatch';

function Main(){
    return(
        <>
            {/* <Counter/> */}

            {/* <Honey/> */}

            <Stopwatch/>
        </>
    )
}


const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<Main/>);