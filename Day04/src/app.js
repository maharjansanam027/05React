import React from "react";
import ReactDOM from "react-dom/client";
import Card from "./component/Card";
import Heading from './component/Heading'
import Footer from "./component/Footer";
import arr from "./component/Arr";

function App() {
  return (
    <>
    <Heading/>

    <button className="button">Sort low to high</button>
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
