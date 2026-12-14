function Card(props) {
  return (
    
      <div id="card" style={{ border: "2px solid black" }}>
        <div id="image">
          <img src={props.image} alt="My image" />
        </div>
        <div id="cardDetails">
          <h1 id="heading">{props.cloth}</h1>
          <h3 id="offer">{props.offer}</h3>
          <h1 id="heading">Rs: {props.price}</h1>
          <h2 id="shopnow">shop now</h2>
        </div>
      </div>
      
  );
}

export default Card;