let inputBox = document.getElementById("display");
let value1, operator, value2;
function minimumDigitInInputBox(){
    let value = inputBox.value;
    if(value.length > 12){
        alert("Maximum 12 digits allowed!");
        inputBox.value = value.slice(0, 12);
    }
}

function clearDisplay(){
    inputBox.value = "";
}

function CaptureValue(values) {
    inputBox.value += values;
    minimumDigitInInputBox();
}


function calculate(operators){
    value1 = inputBox.value;
    operator = operators;
    inputBox.value = "";
}

function equal(){
    value2 = inputBox.value;
    inputBox.value = eval(`${value1} ${operator} ${value2}`);
}

