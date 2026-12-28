import { useState,useEffect } from "react";

export default function fetchData() {
  const [profile, setProfile] = useState([]);
  const [numberOfProfile, setNumberOfProfile] = useState("");

  async function generateProfile(count) {
    try {
      const run = Math.floor(Math.random() * 10000);
      const responce = await fetch(
        `https://api.github.com/users?since=${run}&per_page=${count}`,
      );

      const data = await responce.json();
      setProfile(data);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    generateProfile(10);
  }, []);

  return {profile,numberOfProfile,setNumberOfProfile,generateProfile}
}
