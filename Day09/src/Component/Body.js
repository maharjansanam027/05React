import { useEffect, useState } from "react";

function Body() {
  const [profile, setProfile] = useState([])
  const [numberOfProfile, setNumberOfProfile] = useState(""); 

  async function generateProfile(count) {


    try{
    const run = Math.floor(Math.random()*10000)
    const responce = await fetch(`https://api.github.com/users?since=${run}&per_page=${count}`);

    const data = await responce.json();
    setProfile(data);
    }
    catch(error){
      console.log(error);
      
    }
  }

  useEffect(() => {
    generateProfile(10);
  }, []);

  return (
    <>
      <div className="section">
        <input
          type="text"
          className="input"
          name="input"
          placeholder="search here"
          value={numberOfProfile}
          onChange={(e)=>setNumberOfProfile(e.target.value)}
        />
        <label className="label">Input No</label>
        <button className="generate" onClick={()=>generateProfile(Number(numberOfProfile))}>Generate</button>
      </div>
      <div className="profiles">
        {profile.map((value) => {
          return (
            <div className="card" key={value.id}>
              <img src={value.avatar_url} alt="" />
              <h1>{value.login}</h1>
              <a href={value.html_url} target="_blank">
                Profile Url
              </a>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Body;
