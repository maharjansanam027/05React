import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router"

export default function Github(){
    const [profile, setProfile] = useState(null)
    const [inputdata, setInputData] = useState("");
    const data = useParams();
    const navigate = useNavigate();

    async function fetchData(){
        if (!data.name) return;
        const response = await fetch(`https://api.github.com/users/${data.name}`)
        const data1 = await response.json();

        setProfile(data1);
        console.log(data1);
        
    }

    function handleSubmit() {
    const username = inputdata.trim();
    if (!username) return;

    // 1. Change the route (this triggers useEffect automatically)
    navigate(`/github/${username}`);
    // 2. Optional: clear the input box
    setInputData("");
  } 

    useEffect(()=>{
        fetchData();
    },[data.name])
    
    return(
        <>
        <div className="buttons">
            <input type="text" value={inputdata} onChange={(e)=>setInputData(e.target.value)}/>
            <button className="btn" onClick={handleSubmit}>Submit</button>
        </div>
            <div className="image">
                <img src={profile?.avatar_url} alt="" className="img"/>
                <h2 className="head2">{profile?.login}</h2>
                <Link to={profile?.html_url} target="_blank">Link</Link>
            </div>
        </>
    )
}