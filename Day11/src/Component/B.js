function B(props){
    return(
        <>
            <h1>This is B group. count {props.count}</h1>
            <button onClick={()=>props.setCount(6)}>decre</button>
        </>
    )
}

export default B;