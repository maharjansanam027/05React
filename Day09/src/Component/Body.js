import { useEffect, useState } from "react"

function Body(){

    const [profile, setProfile]= useState([]);

    async function generateProfile(){
        const responce =await fetch("https://api.github.com/users?per_page=10");
        
        const data =await responce.json();

        setProfile(data);
        
    }

    useEffect(()=>{
        generateProfile()
    },[])


    return(
        <>
            <div className="profiles">
                {
                    profile.map((value)=>{
                        return(
                            <div className="card" key={value.id}>
                                <img src={value.avatar_url} alt="" />
                                <h1>{value.login}</h1>
                                <a href={value.html_url} target="_blank">Profile Url</a>
                            </div>
                        )
                    })
                }
            </div>
        </>
    )
}

export default Body;