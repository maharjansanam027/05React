
function Increment({counts,setCount}){
    return(
        <>
            <h3>Children parent {counts}</h3>
            <button onClick={()=>setCount(counts+1)}>Increment</button>
        </>
    )
}

export default Increment;