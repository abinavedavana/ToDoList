const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";

buttons.forEach( button => {
    button.addEventListener("click", () => {
        const value = button.innerText;

        if (value === "Ac"){
            currentInput = "";
            display.innerText = "";
        }
        else if ( value === "<-"){
            currentInput = currentInput.slice(0,-1);
            display.innerText = currentInput;
        }

        else if ( value === "="){
            try {
                const result = new Function ( "return " + currentInput)();
                display.innerText = result;
                currentInput = result.toString();
            } 
            catch (error) {
                display.innerText = error;
                currentInput = "";
            }
        }
        else{
            currentInput += value;
            display.innerText = currentInput;
        }
    });
});

