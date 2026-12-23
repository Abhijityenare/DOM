
const buttons = document.querySelectorAll("button");
const result = document.querySelector("#result");
const previous = document.querySelector("#previous");

let expression = "";

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;

        if (value === "AC") {
            expression = "";
            result.value = "0";
            previous.textContent = "";
        }

        else if (value === "DEL") {
            expression = expression.slice(0, -1);
            result.value = expression || "0";
        }

        else if (value === "=") {
            try {
                if (!expression) return;

                const answer = Function(
                    `"use strict"; return (${expression})`
                )();

                previous.textContent = expression;
                result.value = answer;
                expression = String(answer);

            } catch {
                result.value = "Error";
                expression = "";
            }
        }

        else {
            expression += value;
            result.value = expression;
        }
    });
});
