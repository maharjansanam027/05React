import React, {useCallback, useEffect, useState} from 'react'


function Passwordgenerator(){
    const [password, setPassword] = useState("");
    const [length, setLength] = useState(10);
    const [numChanged, setNumChanged] = useState(false);
    const [charChanged, setCharChanged] = useState(false);
    const [button, setButton] = useState(false);


    const generatePassword = useCallback(()=>{
        let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXxYZ"
        if(numChanged)
            str+="0123456789"
        if(charChanged)
            str+="~!@#$%^&*()/*"

        let pass = "";
        for(let i = 0;i<length;i++){
            pass+= str[Math.floor(Math.random()*str.length)]   
        }
        setPassword(pass);
    },[length,numChanged,charChanged,button])
        
    
    useEffect(()=>{
        generatePassword();
    },[length,numChanged,charChanged,button])
    return(
        <div className="container">
            <h1>{password}</h1>
            <button onClick={()=>setButton(!button)}>Generate password {length}</button>
            <div className="down">
                <input type="range" min={5} max={50} value={length} onChange={(e)=>setLength(e.target.value)}/>
                <label>Length ({length})</label>

                <input type="checkbox" defaultChecked={numChanged} onChange={()=>setNumChanged(!numChanged)}/>
                <label>Number</label>
                <input type="checkbox" defaultChecked={charChanged} onChange={()=>setCharChanged(!charChanged)}/>
                <label>Character</label>
            </div>
        </div>
    )
}

export default Passwordgenerator;