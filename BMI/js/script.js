let height=document.getElementById("height");
let weight=document.getElementById("weight");
let calculate=document.getElementById("calculate");
let store=document.getElementById("store");

calculate.addEventListener("click",()=>{
    let heightUpdate=Number(height.value)
    let weightUpdate=Number(weight.value)

    if(!heightUpdate || !weightUpdate)
        alert("Enter Input First") 

    let heightMeter=heightUpdate/100;
    let heightSqaure=(heightMeter*heightMeter);
    let bmi=(weightUpdate/heightSqaure).toFixed(2);
    store.innerText=bmi
})