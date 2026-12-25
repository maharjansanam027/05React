import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import Increment from './Component/Increment';
import Decrement from './Component/Decrement';

function App(){


    
    return(
        <>
            <h1>Hello Coder Army Main parent</h1>
            <Increment/>
            <Decrement/>
        </>
    )
}



const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App/>)

