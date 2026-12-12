function Heading(){
  return(
    <>
      <div className="heading">
        <img src="https://cdn.iconscout.com/icon/free/png-256/free-myntra-icon-svg-download-png-2249158.png?f=webp" alt="" className="image"/>

        <div className="options">
          <button>MEN</button>
          <button>WOMEN</button>
          <button>KIDS</button>
          <button>HOME</button>
          <button>BEAUTY</button>
          <button>GENZ</button>
          <button>BEAUTY</button>
        </div>
        <input type="text" className="input" placeholder="Search for products,brands and more"/>
        <button className="profile">profile</button>
      </div>
    </>
  )
}

export default Heading;