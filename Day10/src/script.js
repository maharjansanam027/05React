import React from 'react'
import ReactDOM from 'react-dom/client'
import Counter from './Component/Counter';

function Main(){
    return(
        <>
            <Counter/>
        </>
    )
}


const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<Main/>);