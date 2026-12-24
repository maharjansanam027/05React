import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'

function App(){


    const [count, setCount] = useState(0);
    return(
        <>
            <h1>Parent Counter is {count}</h1>
            <button>Increment</button>
        </>
    )
}



const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App/>)

export default App;

