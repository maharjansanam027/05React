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
];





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
    </>
  );
}
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App />);
