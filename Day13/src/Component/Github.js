import { useEffect, useState } from "react";
import { Link, useParams } from "react-router"

export default function Github(){
    const [profile, setProfile] = useState(null)
    const data = useParams();

    async function fetchData(){
        const response = await fetch(`https://api.github.com/users/${data.name}`)
        const data1 = await response.json();

        setProfile(data1);
        console.log(data1);
        
    }

    useEffect(()=>{
        fetchData();
    },[])
    
    return(
        <>
        <div className="buttons">
            <button className="btn">Sanam</button>
            <button className="btn">Sahil</button>
            <button className="btn">Mohan</button>
            <button className="btn">Rohan</button>
        </div>
            <div className="image">
                <img src={profile?.avatar_url} alt="" className="img"/>
                <h2 className="head2">{profile?.login}</h2>
                <Link to={profile?.html_url} target="_blank">Link</Link>
            </div>
        </>
    )
}