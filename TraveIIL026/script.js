function calculate(){

let hotel=parseFloat(document.getElementById("hotel").value)||0;

let food=parseFloat(document.getElementById("food").value)||0;

let travel=parseFloat(document.getElementById("travel").value)||0;

let total=hotel+food+travel;

document.getElementById("total").innerHTML="ค่าใช้จ่ายรวม : "+total+" บาท";

}

function save(){

let note=document.getElementById("note").value;

localStorage.setItem("travel",note);

alert("บันทึกเรียบร้อย");

}

function share(){

let note=document.getElementById("note").value;

navigator.clipboard.writeText(note);

alert("คัดลอกข้อความสำหรับแชร์แล้ว");

}