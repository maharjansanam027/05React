const root = document.getElementById("root");

// const h1 = document.createElement("h1");
// h1.style.backgroundColor = 'green'
// h1.style.fontFamily = "cursive";

// h1.innerHTML = "Hello coder army"


// const para = document.createElement("p");
// para.style.backgroundColor = 'green'
// para.style.fontFamily = "cursive";

// para.innerHTML = "Hello coder army"

// root.append(h1);
// root.append(para);

const React = {
    createElement: function(tag,styles,children) {
        const element = document.createElement(tag);

        for (const key in styles) {
            element.style[key] = styles[key]
        }

        element.innerHTML = children;

        return element;
    }
}

 const ReactDOM = {
    render:function(element,root){
        root.append(element);
    }
}

const element = React.createElement("h1",{backgroundColor:"green",fontSize:"30px"},"Hello Coder Army");

ReactDOM.render(element,root)