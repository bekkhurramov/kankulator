const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let current = "";

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const action = btn.dataset.action;
        const value = btn.textContent;

        if (action === "clear") {
            current = "";
            display.value = "0";
        }
        else if (action === "del") {
            current = current.slice(0, -1);
            display.value = current || "0";
        }
        else if (action === "equal") {
            try {
                current = eval(current).toString();
                display.value = current;
            } catch {
                display.value = "Xato!";
                current = "";
            }
        }
        else {
            current += value;
            display.value = current;
        }
    });
});

