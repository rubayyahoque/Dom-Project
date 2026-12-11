let numberOne=document.getElementById("numberOne");
let numbrTwo=document.getElementById("numerTwo");
let operator=document.getElementById("operator");
let calculation=document.getElementById("calculation");
let store=document.getElementById("store");



calculation.addEventListener("click", ()=>{



    let inputOne=Number(numberOne.value)
    let inputTwo=Number(numberTwo.value)
    let operatorUpdate=operator.value



    if (operatorUpdate==="+"){

     let sum=inputOne + inputTwo;
      store.innerText=sum

    }else{
        console.log("Error")
    }

     if (operatorUpdate==="-"){

     let sub=inputOne - inputTwo;
      store.innerText=sub

    }else{
        console.log("Error")
    }

     if (operatorUpdate==="*"){

     let mul=inputOne * inputTwo;
      store.innerText=mul

    }else{
        console.log("Error")
    }

     if (operatorUpdate==="/"){

     let div=inputOne + inputTwo;
      store.innerText=div

    }else{
        console.log("Error")
    }

     if (operatorUpdate==="+"){

     let sum=inputOne + inputTwo;
      store.innerText=sum

    }else{
        console.log("Error")
    }

})