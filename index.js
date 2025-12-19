const click = document.querySelectorAll("#btn");
const input = document.getElementById("input");
const del = document.getElementById("del");
const clear = document.getElementById("clear");
const remain = document.getElementById("remain")


click.forEach(btn => {
    btn.addEventListener("click", () => {
        input.value += btn.textContent;
    })
});

del.addEventListener("click", () => {
    input.value = input.value.slice(0, -1);
})

clear.addEventListener("click", () => {
    input.value = "";
})


function evalu() {
    try {
        let cal = eval(input.value);
        input.value = cal;
    } catch (e) {
        input.value = 'Error';
    }
}
