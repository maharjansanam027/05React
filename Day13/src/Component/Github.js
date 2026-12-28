import { useEffect, useState } from "react";
import { useParams } from "react-router"

export default function Github(){
    const [profile, setProfile] = useState(null)
    const data = useParams();

    async function fetchData(){
        const response = await fetch(`https://api.github.com/users/${data.name}`)
        const data1 = await response.json();

        setProfile(data1);
        console.log(data1);
        
    }

    // useEffect(()=>{
    //     fetchData();
    // },[])
    
    return(
        <>
            <div className="image">
                <img src={profile?.avatar_url} alt="" />
                <h2>{profile?.login}</h2>
            </div>
        </>
    )
}