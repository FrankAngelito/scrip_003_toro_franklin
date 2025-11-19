let rights = 0;

function addClass(containerDiv, className) {
    containerDiv.classList.add(className);
}

function generatePattern(dimension, boxes) {
    const pattern = [];
    const maxNumber = dimension * dimension;
    
    while (pattern.length < boxes) {
        const randomNumber = Math.floor(1 + Math.random() * maxNumber);
        if (!pattern.includes(randomNumber)) {
            pattern.push(randomNumber);
        }
    }
    return pattern;
}

function createMatrix(dimension, content, boxes, seconds) {
    content.innerHTML = "";
    rights = 0;

    let counter = 1;
    let hasPatternDisappeared = false;
    const pattern = generatePattern(dimension, boxes);

    for (let i = 0; i < dimension; i++) {
        const row = document.createElement("div");
        addClass(row, "demo");

        for (let j = 0; j < dimension; j++) {
            const container = document.createElement("div");
            addClass(container, "content");
            container.textContent = counter;

            const highlighted = pattern.includes(counter);
            if (highlighted) addClass(container, 'highlight');

            container.onclick = function () {
                if (!hasPatternDisappeared) return;
                if (container.classList.contains('clicked')) return;

                addClass(container, 'clicked');

                if (highlighted) {
                    rights++;
                    addClass(container, 'correct');

                    if (rights === boxes) {
                        alert("Genial sigue asi ganaste. ");
                    }
                } else {
                    addClass(container, 'incorrect');
                }
            };

            row.appendChild(container);
            counter++;
        }
        content.appendChild(row);
    }

    const highlightElements = document.querySelectorAll(".highlight");

    setTimeout(() => {
        highlightElements.forEach(el => el.classList.remove("highlight"));
        hasPatternDisappeared = true;
    }, seconds * 1000);
}

function createMemoryGame() {
    const container = document.getElementById('game');
    const dimension = parseInt(document.getElementById('dimension').value);
    const boxes = parseInt(document.getElementById('boxes').value);
    const seconds = parseInt(document.getElementById("seconds").value);

    if (dimension > 0 && boxes > 0 && seconds > 0) {
        createMatrix(dimension, container, boxes, seconds);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("generate-matrix");
    btn.addEventListener("click", createMemoryGame);
});