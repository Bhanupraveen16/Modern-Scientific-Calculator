function appendValue(val){

document.getElementById("display").value += val;

}

function clearDisplay(){

document.getElementById("display").value="";

}

function deleteLast(){

let display=document.getElementById("display");
display.value=display.value.slice(0,-1);

}

function calculate(){

let exp=document.getElementById("display").value;

try{

document.getElementById("display").value=eval(exp);

}
catch{

alert("Invalid");

}

}

function scientific(func){

let val=document.getElementById("display").value;

switch(func){

case "sin":

document.getElementById("display").value=Math.sin(val);
break;

case "cos":

document.getElementById("display").value=Math.cos(val);
break;

case "tan":

document.getElementById("display").value=Math.tan(val);
break;

case "sqrt":

document.getElementById("display").value=Math.sqrt(val);
break;

case "log":

document.getElementById("display").value=Math.log10(val);
break;

}

}

function toggleMode(){

document.body.classList.toggle("dark");
document.body.classList.toggle("light");

}