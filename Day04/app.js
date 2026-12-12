import React from "react";
import ReactDOM from "react-dom/client";

const arr = [
  {
    cloth: "T-shirt",
    offer: "10-20%off",
    image:
      "https://i.pinimg.com/originals/2f/88/e4/2f88e472684efd64dc332357482e2488.jpg",
  },
  {
    cloth: "Pant",
    offer: "20-30%off",
    image:
      "https://www.berluti.com/dw/image/v2/BBMR_PRD/on/demandware.static/-/Sites-masterCatalog_Berluti/default/dwb82db464/images/R31TTU92-002_alessandro-trousers-with-leather-detail_grey-caviar_berluti_01.jpg?sw=1320",
  },
  {
    cloth: "sweter",
    offer: "80-90%off",
    image:
      "https://cdni.llbean.net/is/image/wim/522122_462_41?hei=1095&wid=950&resMode=sharp2&defaultImage=llbprod/522122_462_41",
  },
  {
    cloth: "Towser",
    offer: "30-40%off",
    image:
      "https://assets.timberland.eu/images/t_img/f_auto,h_650,e_sharpen:60,w_650/dpr_2.0/v1776759174/TBC0YH8G433-HERO/Claremont-Straight-Twill-Chino-Trouser-for-Men-in-Dark-Blue-TBL-HERO.png",
  },
  {
    cloth: "shoes",
    offer: "50-60%off",
    image:
      "https://i5.walmartimages.com/seo/Men-s-Casual-Dress-Oxfords-Shoes-Breathable-Knit-Leisure-Fashion-Sneakers-Lightweight-Comfortable-Walking-Shoes_50be9248-82b0-4513-ba6f-836d903729f5.a423a3bcd10e1edfe82c8389446e5d82.jpeg",
  },
  {
    cloth: "Kurta",
    offer: "80-90%off",
    image:
      "https://i.pinimg.com/originals/6c/2a/58/6c2a587171f8fc2124e9e7b21d75e5cf.jpg",
  },
  {
    cloth: "Hot Pant",
    offer: "60-90%off",
    image:
      "https://d1flfk77wl2xk4.cloudfront.net/Assets/dshe-low-rise-plain-hot-pants-l-m-s/17/035/XXL_p0219403517.jpg",
  },
  {
    cloth: "Half jeans",
    offer: "90-94%off",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/12/569732082/HU/SM/AZ/228118210/berry-blue-kids-denim-hot-pant-1000x1000.jpg",
  },
  {
    cloth: "Coat",
    offer: "40-50%off",
    image:
      "https://n.nordstrommedia.com/it/7b77da26-126f-4fa4-bd5a-ab9070ceecd5.jpeg?h=368&w=240&dpr=2",
  },
];


function Footer(){
  return(
    <>
      <img src="https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2026/DECEMBER/3/b8a2a615b5024403a041f5b034be3a23.jpg" alt="" width="1500px" />
    </>
  )
}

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


function Card(props) {
  return (
    
      <div id="card" style={{ border: "2px solid black" }}>
        <div id="image">
          <img src={props.image} alt="My image" />
        </div>
        <div id="cardDetails">
          <h1 id="heading">{props.cloth}</h1>
          <h3 id="offer">{props.offer}</h3>
          <h2 id="shopnow">shop now</h2>
        </div>
      </div>
      
  );
}

function App() {
  return (
    <>
    <Heading/>

    <div id="cardContainer">
      {arr.map((values, index) => (
        <Card
          image={values.image}
          cloth={values.cloth}
          offer={values.offer}
          key={index}
        />
      ))}
      </div>

      <Footer/>
    </>
  );
}
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App />);
