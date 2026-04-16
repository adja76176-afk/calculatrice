const ecran = document.querySelector('.ecran');
const boutons = document.querySelectorAll('button');
let currentinput = "";
boutons.forEach(button => {
    button.addEventListener('click', () => {
        let value = button.innerText;
        if (value === 'AC') {
            currentinput = "";
            ecran.value = "";
        } else if (value === "=") {
            try {
                currentinput = eval(currentinput);
                ecran.value = currentinput;
            } catch {
                ecran.value = "Error";
                currentinput = "";
            }
        } else {
            currentinput += value;
            ecran.value = currentinput;
        }
    }
    )
})