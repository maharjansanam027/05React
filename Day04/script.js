import React from 'react'
import ReactDOM from "react-dom/client";

function showElement() {
    return(
        <>
            <h1>Hello Coder Army this is showElement function</h1>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nisi odio quaerat minima excepturi, quia earum ab. Consequatur aut distinctio animi sint!</p>
        </>
    )
}

// how to send props in function 

function ShowDetails(props){
    return(
        <>
            <h1>Your name is {props.name}</h1>
            <h2>Age is {props.age}</h2>
            <p>Address: {props.address}</p>
        </>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(<ShowDetails name="Sanam" age="26" address="Godawari"/>);