/* ---------- SOUND ---------- */
function playSound(){
let sound = document.getElementById("clickSound");
if(sound){
sound.currentTime = 0;
sound.play().catch(()=>{});
}
}

/* ---------- CALCULATOR ---------- */
function calculate(op){

let a = parseFloat(document.getElementById("num1").value);
let b = parseFloat(document.getElementById("num2").value);
let r;

if(op==="+") r=a+b;
if(op==="-") r=a-b;
if(op==="*") r=a*b;
if(op==="/") r=b!==0 ? a/b : "Cannot divide by 0";

document.getElementById("result").innerText="Result: "+r;

/* Add to history */
let item=document.createElement("li");
item.textContent = a + " " + op + " " + b + " = " + r;
document.getElementById("history").appendChild(item);
}

/* ---------- EXTRA BUTTONS ---------- */
function clearFields(){
    document.getElementById("num1").value="";
    document.getElementById("num2").value="";
    document.getElementById("result").innerText="";

    // ✅ CLEAR HISTORY
    let historyList = document.getElementById("history");
    historyList.innerHTML = "";
}


    // 🔥 Clear history also
    document.getElementById("history").innerHTML="";


function logout(){
window.location.href="login.html";
}

/* ---------- USER WELCOME ---------- */
window.onload = function(){
let name = localStorage.getItem("user");
if(name){
document.getElementById("welcome").innerText =
"Welcome, " + name + " 👋";
}
}

/* ---------- CLOCK ---------- */
setInterval(function(){
let t = new Date();
document.getElementById("clock").innerText =
t.toLocaleTimeString();
},1000);

/* ---------- THEME ---------- */
function toggleTheme(){
document.body.classList.toggle("dark");
}

/* ---------- SCIENTIFIC ---------- */
function square(){
    let a = parseFloat(document.getElementById("num1").value);

    if(isNaN(a)){
        alert("Enter a number in First box");
        return;
    }

    let r = a * a;
    document.getElementById("result").innerText = "Result: " + r;

    // Add to history
    let item = document.createElement("li");
    item.textContent = a + "² = " + r;
    document.getElementById("history").appendChild(item);
}


function sqrt(){
    let a = parseFloat(document.getElementById("num1").value);

    if(isNaN(a)){
        alert("Enter a number in First box");
        return;
    }

    let r = Math.sqrt(a);
    document.getElementById("result").innerText = "Result: " + r;

    // Add to history
    let item = document.createElement("li");
    item.textContent = "√" + a + " = " + r;
    document.getElementById("history").appendChild(item);
}

