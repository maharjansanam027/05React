import React, { useContext, useState } from 'react'
import ReactDOM from 'react-dom/client'
import A from './Component/A';
import B from './Component/B';
import C from './Component/C';
import GlobalContext from './global';
import D from './Component/D';


function App(){

    const [count, setCount] = useState(50);

    
    return(
        <>
            <GlobalContext.Provider value={{count,setCount}}>
                <h1>Problem solving with useContest hook</h1>
                <A/>
                <C/>
                <D/>
            </GlobalContext.Provider>
        </> 
    )
}



const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App/>)

