import React from 'react'
import ReactDOM from 'react-dom/client'
import Heading from './Component/Heading';
import Body from './Component/Body';

function GethubProfile(){

    //Heading
    // profiles
    // https://api.github.com/users?per_page=10

    return(
        <>
            <Heading/>
            
            <Body/>
        </>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<GethubProfile/>)