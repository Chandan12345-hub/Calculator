
let display = document.getElementById("display");

function show(value) {
    if (display.value === "Error") {
        display.value = "";
    }

    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        let result = eval(display.value);

        if (Number.isFinite(result)) {
            display.value = result;
        }
        else {
            display.value = "Error";
        }
    }
    catch {
        display.value = "Error";
    }
}
