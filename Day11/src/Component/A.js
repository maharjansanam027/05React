import B from "./B";

function A({count,setCount}){
    return(
        <>
            <h1>This is A group. count {count}</h1>
            <B count={count} setCount={setCount}/>
        </>
    )
}

export default A;