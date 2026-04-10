const panier = document.getElementById("panier");
const plante1 = [document.getElementById("plante1"), false, false, false, false];
const plante2 = [document.getElementById("plante2"), false, false, false, false];
const plante3 = [document.getElementById("plante3"), false, false, false, false];
const jardin = document.querySelector("jardin");
const plantes = document.querySelectorAll(".plante");

function pl1(event){
    let clique = event.target;
    if (plante1[1] === false && plante1[2] === false && plante1[3] === false && plante1[4] === false) {
        clique.style.backgroundColor = "DarkSeaGreen";
        plante1[1] = true;
        console.log(plante1[1]);
    }
    else if (plante1[1] === true && plante1[2] === false && plante1[3] === false && plante1[4] === false) {
        clique.style.backgroundColor = "LightSeaGreen";
        clique.style.height = "60%";
        plante1[2] = true;
        console.log(plante1[2]);
    }
    else if (plante1[1] === true && plante1[2] === true && plante1[3] === false && plante1[4] === false) {
        clique.style.backgroundColor = "Teal";
        clique.style.position = "absolute";
        clique.style.bottom = "0%";
        clique.style.right = "25%";
        plante1[3] = true;
        console.log(plante1[3]);
    }
};
function pl2(event){
    let clique2 = event.target;
    if (plante2[1] === false && plante2[2] === false && plante2[3] === false && plante2[4] === false) {
        clique2.style.backgroundColor = "DarkSeaGreen";
        plante2[1] = true;
        console.log(plante2[1]);
    }
    else if (plante2[1] === true && plante2[2] === false && plante2[3] === false && plante2[4] === false) {
        clique2.style.backgroundColor = "LightSeaGreen";
        clique2.style.height = "60%";
        plante2[2] = true;
        console.log(plante2[2]);
    }
    else if (plante2[1] === true && plante2[2] === true && plante2[3] === false && plante2[4] === false) {
        clique2.style.backgroundColor = "Teal";
        clique2.style.position = "absolute";
        clique2.style.bottom = "0%";
        clique2.style.right = "25%";
        plante2[3] = true;
        console.log(plante2[3]);
    }
};
function pl3(event){
    let clique3 = event.target;
    if (plante3[1] === false && plante3[2] === false && plante3[3] === false && plante3[4] === false) {
        clique3.style.backgroundColor = "DarkSeaGreen";
        plante3[1] = true;
        console.log(plante1[1]);
    }
    else if (plante3[1] === true && plante3[2] === false && plante3[3] === false && plante3[4] === false) {
        clique3.style.backgroundColor = "LightSeaGreen";
        clique3.style.height = "60%";
        plante3[2] = true;
        console.log(plante1[2]);
    }
    else if (plante3[1] === true && plante3[2] === true && plante3[3] === false && plante3[4] === false) {
        clique3.style.backgroundColor = "Teal";
        clique3.style.position = "absolute";
        clique3.style.bottom = "0%";
        clique3.style.right = "25%";
        plante3[3] = true;
        console.log(plante3[3]);
    }
};
plantes.forEach(function(e) {
    e.addEventListener("click", pl1);
    
});