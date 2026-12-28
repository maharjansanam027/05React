import { useEffect, useState } from "react";
import fetchData from "../fetchData";

function Body() {
  
  const {profile,numberOfProfile,setNumberOfProfile,generateProfile} = fetchData();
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
