



const display = document.getElementById("display");
let errorTimeout;

// 1. إضافة القيم للشاشة
function appendValue(value) {

  if (display.value === "Error") {
    display.value = "";
  }

  // منع تكرار النقطة العشرية في نفس الرقم
  if (value === "." && display.value.endsWith(".")) return;

  if (display.value === "0" && value !== ".") {
    display.value = value;
  } else {
    display.value += value;
  }
}


function clearDisplay() {
  display.value = "";
  if (errorTimeout) clearTimeout(errorTimeout);
}


function deleteLast() {
  if (display.value === "Error") {
    clearDisplay();
  } else {
    display.value = display.value.slice(0, -1);
  }
}

function safeCalculate(expression) {

  let formattedExpr = expression.replace(/%/g, "/100");


  if (/[^0-9+\-*/.]/.test(formattedExpr)) {
    throw new Error("Invalid Input");
  }

  return new Function(`return ${formattedExpr}`)();
}


function calculate() {
  try {
    if (display.value.trim() !== "") {
      const result = safeCalculate(display.value);

      if (!isFinite(result) || isNaN(result)) {
        throw new Error("Math Error");
      }

      display.value = result;
    }
  } catch (error) {
    display.value = "Error";
    
    if (errorTimeout) clearTimeout(errorTimeout);
    errorTimeout = setTimeout(() => {
      clearDisplay();
    }, 2000);
  }
}