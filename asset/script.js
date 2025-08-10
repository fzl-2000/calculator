
//variables
let res=document.getElementById('final-result')
let currentInputElement=document.getElementById('current-input')
let backspace=document.getElementById('backspace')
let calulatorNums=document.querySelectorAll('.grid-item')
let currentInput = "0";   
let fullExpression = ""; 
let lastOperator = null;  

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
        handleOperation(target.textContent);
    } else {
        handleNumber(target.dataset.input);
    }
}

function handleNumber(data) {
    if (lastOperator === "=") {
        currentInput = "0";
        fullExpression = "";
        lastOperator = null;
    }

    if (currentInput === "0" && data !== '.') {
        currentInput = "";
    }

    if (currentInput.length >= 15)
         return;

    if (data === '.') {
        if (!currentInput.includes('.')) {
            currentInput += data;
        }
    } else {
        currentInput += data;
    }

    lastOperator = null;
}

