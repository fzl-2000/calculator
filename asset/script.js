//variables
let res=document.getElementById('final-result')
let currentInputElement=document.getElementById('current-input')
let backspace=document.getElementById('backspace')
let cls=document.getElementById('cls')
let opnp=document.getElementById('open')
let closep=document.getElementById("close")
let devide=document.getElementById('devide')
let multiply=document.getElementById('multiply')
let minus=document.getElementById('minus')
let plus=document.getElementById('plus')
let nep=document.getElementById('ne-p')
let eqaul=document.getElementById('eqaul')
let lastop=""
let memory=0
let priviousInput=''
let calulatorNums=document.querySelectorAll('.grid-item')
calulatorNums.forEach(button=>{
    button.addEventListener('click' ,inputnums)
})
//input nums function
function inputnums(e) {
    const target = e.target;
    if (!target.classList.contains('grid-item'))
        { return;
        }
    if (target.classList.contains('op')) {
        handleOperator(target.textContent);
    } else {
        handleNumber(target.dataset.input);
    }
}
// for handle numbers

function handleNumber(data) {
    // for delet first 0
    if (currentInputElement.textContent === "0") {
        currentInputElement.textContent = "";}
    //for currentInput elemnt length shouldnt be more than 15
    if (currentInputElement.textContent.length >= 15) {
        return;
    }
    if (data === '.') {
        if (!currentInputElement.textContent.includes('.')) {
            currentInputElement.textContent += data;
        }
    } 
    else {
             currentInputElement.textContent += data;
        
    }
     memory = currentInputElement.textContent;
}

//for handle oprator
