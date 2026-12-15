Index.js

function component() {
    const element = document.createElement('div');
    element.innerHTML = "Witaj, Webpack!";
    return element;
}

document.body.appendChild(component());

