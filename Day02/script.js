const element = React.createElement("h1",{id:"heading",className:"coder",style:{backgroundColor:"black",color:"white",fontFamily:"cursive"}},"Hello Coder Army");

const element1 = React.createElement("h2",{id:"heading1",className:"coder",style:{backgroundColor:"green",color:"white",fontFamily:"cursive"}},"this is heading2");

const div1 = React.createElement("div",{},[element,element1])

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(div1);