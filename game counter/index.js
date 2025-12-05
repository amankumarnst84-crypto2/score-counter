num1=0
num2=0

let c1 = document.getElementById("score1")
let c2 = document.getElementById("score2")
console.log(c2)

function add11(){
    num1+=1
    c1.innerText=num1;
}
function add21(){
    num1+=2
    c1.innerText=num1;
}
function add31(){
    num1+=3
    c1.innerText=num1;
}
function add12(){
    num2+=1
    c2.innerText=num2;
}
function add22(){
    num2+=2
    c2.innerText=num2;
}
function add32(){
    num2+=3
    c2.innerText=num2;
}
function next(){
    c1.innerText=0;
    c2.innerText=0;
    num1=0
    num2=0
}
