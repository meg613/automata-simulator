function simulate(){

let states=document.getElementById("states").value.split(",");
let start=document.getElementById("start").value;
let accept=document.getElementById("accept").value.split(",");
let input=document.getElementById("inputString").value;

let transitions=JSON.parse(document.getElementById("transitions").value);

let current=start;

for(let symbol of input){

if(transitions[current] && transitions[current][symbol]){

current=transitions[current][symbol];

}else{

document.getElementById("result").innerText="Rejected";
return;

}

}

if(accept.includes(current)){
document.getElementById("result").innerText="Accepted";
}else{
document.getElementById("result").innerText="Rejected";
}

}