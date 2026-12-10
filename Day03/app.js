import React from "react";
import ReactDOM from "react-dom/client";

const name = "sanam";

// const element = React.createElement("h1",{},"Hello Coder Army");

// const element = (
//   <div>
//     <h1>Hello Coder Army</h1>
//     <p>
//       Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas accusamus
//       consequatur laboriosam excepturi inventore quod!
//     </p>
//   </div>
// );


const element = (
  <>
    <h1 style={{backgroundColor:"green",fontFamily:"cursive"}}>Hello Coder Army {name}</h1>
    <p id="para">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas accusamus
      consequatur laboriosam excepturi inventore quod!
    </p>
  </>
);

// function based component

function showElement() {
    return (
        <div>
        <h1>this is Function base component</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia nihil commodi corporis perferendis distinctio, dolorum harum, deleniti voluptates voluptatum ipsum quia.</p>
        </div>
    );
}

const element1 = showElement();

const result = <>{element} {showElement()}</>

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(result);
