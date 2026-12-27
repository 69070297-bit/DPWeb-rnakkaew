$("#calc").on("submit", function (event) {
    event.preventDefault();

    const left = $("#left").val();
    const right = $("#right").val();
    const operator = $("#operator").val();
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