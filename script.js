const display = document.getElementById("display");
const historyList = document.getElementById("history");
const themeBtn = document.getElementById("themeBtn");

function appendValue(value){
display.value += value;
}

function clearDisplay(){
display.value = "";
}

function deleteLast(){
display.value = display.value.slice(0,-1);
}

function calculate(){

try{

let expression = display.value;
let result = eval(expression);

let li = document.createElement("li");
li.textContent = `${expression} = ${result}`;
historyList.prepend(li);

localStorage.setItem(
"calcHistory",
historyList.innerHTML
);

display.value = result;

}
catch{
display.value = "Error";
}

}

window.onload = () =>{
historyList.innerHTML =
localStorage.getItem("calcHistory") || "";
};

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
themeBtn.innerHTML =
'<i class="fas fa-sun"></i>';
}
else{
themeBtn.innerHTML =
'<i class="fas fa-moon"></i>';
}

});

document.addEventListener("keydown",(e)=>{

if(
"0123456789+-*/.%".includes(e.key)
){
display.value += e.key;
}

if(e.key === "Enter"){
calculate();
}

if(e.key === "Backspace"){
deleteLast();
}

});