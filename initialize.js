let counts = {
    A: 0,
    B: 0,
    C: 0
};

function changeCount(name, amount) {
    counts[name] += amount;

    const display = document.getElementById("count" + name);

    display.textContent = counts[name];

    if (counts[name] < 0) {
        display.style.color = "red";
    } else {
        display.style.color = "black";
    }
}