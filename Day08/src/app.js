let a = 20;

function greet(){
    let b = 10;

    function meet(){
        console.log(a);
        console.log(b);
    }

    return meet();
}

let num = greet();
num();
