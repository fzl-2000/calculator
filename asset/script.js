//variables
let finalResultElement=document.getElementById('final-result')
let currentInputElement=document.getElementById('current-input')
let currentInputElementD=document.getElementById("current-inputD")
let finalResultElementD=document.getElementById("final-resultD")
let backspace=document.querySelectorAll('.backspace')
let calulatorNumsDark=document.querySelectorAll(".dark-calculator .numbers-op")
let calulatorNumsLight=document.querySelectorAll('.light-calculator .numbers-op')

class calculator{
    constructor(currentInputElement,finalResultElement){
        this.currentInput=""
        this.finalResult=""
        this.currentInputElement = currentInputElement;
        this.finalResultElement = finalResultElement;
    }
     updateDisplay() {

    this.currentInputElement.textContent = this.currentInput || "0";
    this.finalResultElement.textContent =this.finalResult;
    }
     handleNumber(data) {
    if (this.currentInput === "0" && data !== '.') {
        this.currentInput = "";
    }

    if (this.currentInput.length >= 15)
         return;

    if (data === '.') {
        if (!this.currentInput.includes('.')) {
            this.currentInput += data;
        
        }
    } else {
        this.currentInput += data;
       
    }

    this.updateDisplay()
}
     handleOp(op) {
    const operator = op.trim();
    
    if (operator === "C") {
      this.reset();
    } else if (operator === "=") {
      try {
        const cleanInput = this.currentInput.replace(/\s+/g, "");
        
        if (!this.isParenthesesBalanced(cleanInput)) {
          this.finalResult = "خطا: پرانتزها نامتوازن";
        } 
        else if (cleanInput.includes("/0") || cleanInput.includes('/ 0')) {
          this.finalResult = "خطا: تقسیم بر صفر";
        } 
        else {
          this.finalResult = eval(cleanInput);
        }
      } catch {
        this.finalResult = "خطا در محاسبه";
        setTimeout(() => {
            this.reset()
        }, 2000);
      }
    } else if (operator === "+/-") {
      if (this.currentInput) {
        this.currentInput = String(-1 * parseFloat(this.currentInput)) + " ";
      }
    } else {
      this.currentInput = this.currentInput.trim() + " " + operator + " ";
    }
    
    this.updateDisplay();
  }

  erase() {
    this.currentInput = this.currentInput.slice(0, -1);
    if (this.currentInput === "") this.currentInput = "0";
    this.updateDisplay();
  }

  reset() {
    this.currentInput = "";
    this.finalResult = "";
    this.updateDisplay();
  }

  isParenthesesBalanced(expr) {
    let balance = 0;
    for (let char of expr) {
      if (char === '(') balance++;
      if (char === ')') balance--;
      if (balance < 0) return false;
    }
    return balance === 0;
  }
}
/**************************object */

const lightCalculator = new calculator(currentInputElement,finalResultElement);
const darkCalculator = new calculator(currentInputElementD,finalResultElementD);

calulatorNumsLight.forEach(button=>{
    button.addEventListener('click', (e) => {
      const target = e.target.closest('.grid-item');
      if (!target) return;
      
      const value = target.dataset.input;
      const isOperator = target.classList.contains("op");
      const op = target.textContent;
      
      if (value) {
        lightCalculator.handleNumber(value);
      } else if (isOperator) {
        lightCalculator.handleOp(op);
      }
})
})

calulatorNumsDark.forEach(button=>{

    button.addEventListener('click', (e) => {
      const target = e.target.closest('.grid-item');
      if (!target) return;
      
      const value = target.dataset.input;
      const isOperator = target.classList.contains("op");
      const op = target.textContent;
      
      if (value) {
        darkCalculator.handleNumber(value);
      } else if (isOperator) {
        darkCalculator.handleOp(op);
      }
})
})

backspace.forEach(eraseBtn => {
  eraseBtn.addEventListener('click', () => {
    const calculator = eraseBtn.closest('.light-calculator') ? lightCalculator : darkCalculator;
    calculator.erase();
  });
});
