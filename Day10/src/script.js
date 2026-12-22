import React from 'react'
import ReactDOM from 'react-dom/client'
import Honey from './Component/Honey';

function Main(){
    return(
        <>
            {/* <Counter/> */}

            <Honey/>
        </>
    )
}


const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<Main/>);