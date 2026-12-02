// Déeclaration de variables

console.log(window);       // le super objet JS
// console.log(window.document);
console.log(document);     // l'objet représentant le document HTMLè
// Sélection de l'element body
// let elementBoy = document
let elementBody = document.querySelector("body");
console.log(elementBody);

// sélection de 1er l'element input par son id 
let firstElementInput = document.getElementById("firstColor");
console.log(firstElementInput);

let secondElementInput = document.querySelector("#secondColor");
console.log(secondElementInput);

firstElementInput.addEventListener("input",(evt) => {
    elementBody.style = `background: linear-gradient(to right, ${firstElementInput.value}, ${secondElementInput.value})`;
    document.querySelector("p").innerText = elementBody.style.background;
});

secondElementInput.addEventListener("input",function(evt){
    elementBody.style = `background: linear-gradient(to right, ${firstElementInput.value}, ${secondElementInput.value})`;
    document.querySelector("p").innerText = elementBody.style.background;
});