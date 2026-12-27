const form = document.getElementById("calc");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const left = document.getElementById("left").value;
    const right = document.getElementById("right").value;
    const operator = document.getElementById("operator").value;
    const isInteger = /^\d+$/;

    if (!isInteger.test(left) || !isInteger.test(right)) {
        alert("Error :(");
        return;
    }

    const a = Number(left);
    const b = Number(right);
    let result;

    if ((operator === "/" || operator === "%") && b === 0) {
        result = "It's over 9000!";
    } else if (operator === "+") {
        result = a + b;
    } else if (operator === "-") {
        result = a - b;
    } else if (operator === "*") {
        result = a * b;
    } else if (operator === "/") {
        result = a / b;
    } else {
        result = a % b;
    }

    console.log(result);
    alert(result);
});

setInterval(function () {
    alert("Please, use me...");
}, 30000);
