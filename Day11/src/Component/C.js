import { useContext } from 'react';
import GlobalContext from '../global'


function C(){

    const {count,setCount} = useContext(GlobalContext);
    return(
        <>
            <h1>This is C. and taking global data {count}</h1>
        </>
    )
}

export default C;