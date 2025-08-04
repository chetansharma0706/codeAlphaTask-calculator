class Calculator {
  constructor(previousOperandTextElement, currentOperandTextElement) {
    this.previousOperandTextElement = previousOperandTextElement;
    this.currentOperandTextElement = currentOperandTextElement;
    this.clear();
  }

  clear() {
    this.currentOperand = '';
    this.previousOperand = '';
    this.operation = undefined;
    this.updateDisplay();
  }

  delete() {
    this.currentOperand = this.currentOperand.toString().slice(0, -1);
    if (this.currentOperand === '') {
      this.currentOperand = '0';
    }
    this.updateDisplay();
  }

  appendNumber(number) {
    if (number === '.' && this.currentOperand.includes('.')) return;
    if (this.currentOperand === '0' && number !== '.') {
      this.currentOperand = number.toString();
    } else {
      this.currentOperand = this.currentOperand.toString() + number.toString();
    }
    this.updateDisplay();
  }

  chooseOperation(operation) {
    if (this.currentOperand === '') return;
    if (this.previousOperand !== '') {
      this.compute();
    }
    this.operation = operation;
    this.previousOperand = this.currentOperand;
    this.currentOperand = '';
    this.updateDisplay();
  }

  compute() {
    let computation;
    const prev = parseFloat(this.previousOperand);
    const current = parseFloat(this.currentOperand);

    if (isNaN(prev) || isNaN(current)) return;

    switch (this.operation) {
      case '+':
        computation = prev + current;
        break;
      case '-':
        computation = prev - current;
        break;
      case '×':
        computation = prev * current;
        break;
      case '÷':
        if (current === 0) {
          this.showError('Cannot divide by zero');
          return;
        }
        computation = prev / current;
        break;
      default:
        return;
    }

    this.currentOperand = computation;
    this.operation = undefined;
    this.previousOperand = '';
    this.updateDisplay();
  }

  showError(message) {
    this.currentOperandTextElement.textContent = message;
    this.currentOperandTextElement.classList.add('error');
    setTimeout(() => {
      this.clear();
      this.currentOperandTextElement.classList.remove('error');
    }, 2000);
  }

  getDisplayNumber(number) {
    const stringNumber = number.toString();
    const integerDigits = parseFloat(stringNumber.split('.')[0]);
    const decimalDigits = stringNumber.split('.')[1];
    let integerDisplay;

    if (isNaN(integerDigits)) {
      integerDisplay = '';
    } else {
      integerDisplay = integerDigits.toLocaleString('en', {
        maximumFractionDigits: 0,
      });
    }

    if (decimalDigits != null) {
      return `${integerDisplay}.${decimalDigits}`;
    } else {
      return integerDisplay;
    }
  }

  updateDisplay() {
    if (this.currentOperand === '') {
      this.currentOperandTextElement.textContent = '0';
    } else {
      this.currentOperandTextElement.textContent = this.getDisplayNumber(
        this.currentOperand
      );
    }

    if (this.operation != null) {
      this.previousOperandTextElement.textContent = `${this.getDisplayNumber(
        this.previousOperand
      )} ${this.operation}`;
    } else {
      this.previousOperandTextElement.textContent = '';
    }
  }
}

// Initialize calculator
const previousOperandTextElement = document.getElementById('previousOperand');
const currentOperandTextElement = document.getElementById('currentOperand');
const calculator = new Calculator(
  previousOperandTextElement,
  currentOperandTextElement
);

// Add button press animation
document.querySelectorAll('.btn').forEach((button) => {
  button.addEventListener('click', function () {
    this.classList.add('btn-pressed');
    setTimeout(() => {
      this.classList.remove('btn-pressed');
    }, 100);
  });
});

// Keyboard support
document.addEventListener('keydown', function (event) {
  const key = event.key;

  if ((key >= '0' && key <= '9') || key === '.') {
    calculator.appendNumber(key);
  } else if (key === '+' || key === '-') {
    calculator.chooseOperation(key);
  } else if (key === '*') {
    calculator.chooseOperation('×');
  } else if (key === '/') {
    event.preventDefault();
    calculator.chooseOperation('÷');
  } else if (key === 'Enter' || key === '=') {
    calculator.compute();
  } else if (key === 'Escape') {
    calculator.clear();
  } else if (key === 'Backspace') {
    calculator.delete();
  }
});

// Touch event handling for better mobile experience
document.querySelectorAll('.btn').forEach((button) => {
  button.addEventListener('touchstart', function (e) {
    e.preventDefault();
    this.style.transform = 'translateY(0) scale(0.95)';
  });

  button.addEventListener('touchend', function (e) {
    e.preventDefault();
    this.style.transform = '';
    this.click();
  });
});
