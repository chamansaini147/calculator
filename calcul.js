const userInput = document.querySelector("input");
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.value;

        switch (value) {
            case "AC":
                expression = "";
                userInput.value = "";
                break;

            case "DE":
                expression = expression.slice(0, -1);
                userInput.value = expression;
                break;

            case "=":
                try {
                    expression = eval(expression).toString();
                    userInput.value = expression;
                } catch {
                    userInput.value = "Error";
                    expression = "";
                }
                break;

            default:
                expression += value;
                userInput.value = expression;
        }
    });
});