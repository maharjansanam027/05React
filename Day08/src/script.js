import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import Passwordgenerator from './Component/PasswordGenerator';

function Main1(){
    return(
        <>
            <Passwordgenerator/>
        </>
    )
}


const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<Main1/>)