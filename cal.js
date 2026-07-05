var input = document.getElementById("display");

function enterNumber(num) {
    input.value += num;
}

function deleteLast() {
    input.value = String(input.value).substring(0, input.value.length - 1);
}

function clearDisplay() {
    input.value = "";
}

function calculate() {
    
    input.value =  eval(input.value);
}