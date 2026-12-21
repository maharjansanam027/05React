import { useEffect, useState } from "react";

function Body() {
  const [profile, setProfile] = useState([])
  const [numberOfProfile, setNumberOfProfile] = useState(""); 

  async function generateProfile() {
    const responce = await fetch("https://api.github.com/users?per_page=10");

    const data = await responce.json();

    setProfile(data);
  }

  useEffect(() => {
    generateProfile();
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
        <button className="generate">Generate</button>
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
