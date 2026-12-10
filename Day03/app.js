import React from "react";
import ReactDOM from "react-dom/client";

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
    <h1 style={{backgroundColor:"green",fontFamily:"cursive"}}>Hello Coder Army</h1>
    <p id="para">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas accusamus
      consequatur laboriosam excepturi inventore quod!
    </p>
  </>
);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(element);
