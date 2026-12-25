import { useContext } from 'react';
import GlobalContext from '../global'


function C(){

    const data = useContext(GlobalContext);
    return(
        <>
            <h1>This is C. and taking global data {data}</h1>
        </>
    )
}

export default C;