import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import Card from "./component/Card";
import Heading from './component/Heading'
import Footer from "./component/Footer";
import arr from "./component/Arr";

function App() {

  const [A, setA] = useState(arr);
  function sortPrice(){
    A.sort((a,b)=>a.price-b.price)
    setA([...A]); // setA(A); here react optimize by checking if the data change real or not it is object so we have to make clone but react check for reference for object or array it store reference in ram
  }

  function lessThan500(){
    let filtered = A.filter(values=>values.price<=500)
    setA(filtered);
  }
  function moreThan1000(){
    let filtered = A.filter(values=>values.price>=1000)
    setA(filtered);
  }

  function resetFilter(){
    setA(arr);
  }
  return (
    <>
    <Heading/>

    <button className="button" onClick={sortPrice}>Sort low to high</button>
    <button className="button" onClick={lessThan500}>Less than 500</button>
    <button className="button" onClick={moreThan1000}>More than 1000</button>
    <button className="button" onClick={resetFilter}>Reset Filter</button>
    <div id="cardContainer">
      {A.map((values, index) => (
        <Card
          image={values.image}
          cloth={values.cloth}
          offer={values.offer}
          price={values.price}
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
