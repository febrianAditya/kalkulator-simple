// console.log("aku terpanggil");

// const titlePage = document.getElementById("title")
const paragraphOne = document.getElementsByClassName("paragraphOne")
const titlePage = document.querySelector("#title")
const divCreateBy = document.getElementById("createdBy")

const newCreated = document.createElement("p")

const display = document.getElementById("display")

const buttonZero = document.getElementById("buttonNol")
const buttonOne = document.getElementById("buttonOne")
const buttonTwo = document.getElementById("buttonTwo")
const buttonPlus = document.getElementById("operatorPlus")
const buttonEqual = document.getElementById("equalButton")

let tampNumberOne
let tampNumberTwo
let operatorTamp

buttonOne.addEventListener("click", () => {
    const inputNumber = buttonOne.innerText
    tampNumberOne = inputNumber
    // display.value = inputNumber
    display.value = inputNumber
})

buttonTwo.addEventListener("click", () => {
    const inputNumber = buttonTwo.innerText
    tampNumberTwo = inputNumber

    display.value = inputNumber
})

buttonPlus.addEventListener('click', () => {
    const operator = buttonPlus.innerText
    operatorTamp = operator

    display.value = operator
})

buttonEqual.addEventListener("click", () => {
    let result = Number(tampNumberOne) + Number(tampNumberTwo)
    display.value = result
})

titlePage.style.color = "black"

equalButton.addEventListener("click", (e) => {
    // e.preventDefault()

    // console.log("aku tertekan");
    // titlePage.innerText = "Steven Okay"
    // titlePage.style.color = "red"
    let colorStyle = titlePage.style.color 
    // console.log(colorStyle);
    if (colorStyle === "black") {
        console.log("masuk kesini");
        titlePage.style.color = "red"
    }else {
        titlePage.style.color = "black"
    }
    
})

// newCreated.innerText = "Creatde by: Ko Ahong"
// divCreateBy.append(newCreated)

// buttonZero.addEventListener("click", () => {
//     // console.log("aku tertekan");
    
// })


// console.log(titlePage);

// titlePage.style.backgroundColor = "red"



// console.log("11111");
// console.log(titlePage, "===> TITLE PAGE PERTAMA");
// console.log("22222");


// titlePage.innerHTML = "Steven Tanpa Pemanis Buatan"
// console.log("333333");
// console.log(titlePage, "===> TITLE PAGE KEDUA");




