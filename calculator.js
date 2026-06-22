
let multiply = document.querySelector(".multiply")
let plus = document.querySelector(".plus")
let minus = document.querySelector(".minus")
let divide = document.querySelector(".divide")
let equal = document.querySelector(".count-total")

let display = document.querySelector(".input-total")
let buttons = document.querySelectorAll(".number-btn");
let clear = document.querySelector(".clear-btn")


for(let i = 0; i < buttons.length; i++){

    buttons[i].addEventListener("click", function() {

     console.log(buttons[i].textContent);
     display.value += buttons[i].textContent;
     
    })
    


}

 function addition () {
    plus.addEventListener("click", function (){

    display. value += "+";


    })



 }
 function substraction () {
    minus.addEventListener("click", function (){

    display. value += "-";


    })



 }
 function multiplication () {
    multiply.addEventListener("click", function (){

    display. value += "*";

    })



 }
 function division () {
    divide.addEventListener("click", function (){
        

    display. value += "/";
        console.log(display.value);



    })



 }

 function countTotal () {
    equal.addEventListener("click", function () {
     display.value = eval(display.value);



     
    })
 }

function clearDisplay () {
    clear.addEventListener("click", () => {
        display.value = "";


    })
}



clearDisplay();
 addition();
 division()
 substraction();
 multiplication();
 countTotal();
