const cores = [
  "red",
  "green",
  "blue",
  "yellow",
  "orange",
  "purple",
  "pink",
  "brown",
  "black",
  "white",
  "gray",
  "cyan",
  "magenta",
  "lime",
  "indigo",
  "violet",
  "gold",
  "silver",
  "beige",
  "coral",
  "turquoise",
  "navy",
  "maroon",
  "olive",
  "teal"
];

let indiceAtual = 0;
console.log(cores);
document.addEventListener("keydown", function(e){
    let div = document.getElementById("mensagem");
    const objetocor = {
        key : e.key.toLocaleLowerCase(),
        color : ""
    }

    if (objetocor.key === "r"){
        objetocor.color  = "red"
    }
    else if (objetocor.key === "g"){
       objetocor.color  = "green"
    }
    else if (objetocor.key === "b") {
        objetocor.color  = "blue"
    }
    else if (objetocor.key === "y"){
        objetocor.color  = "yellow"
    }
    else if (objetocor.key === "p"){
        objetocor.color  = "purple"
    }
    else if (objetocor.key === "n"){
        objetocor.color = "black"
    }
    else if (objetocor.key === "d"){
        objetocor.color = "white"
    }
    else if (objetocor.key === "x"){
        objetocor.color = ""
    }else {
        objetocor.color = cores[indiceAtual];
        indiceAtual++;
        if (indiceAtual >= cores.length) {
            indiceAtual = 0;
        }

    }


    document.body.style.background = objetocor.color ;
    div.innerHTML = `Cor: ${objetocor.color}`
    console.log(`Tecla pressionada: ${e.key}`)
    const rgb = getComputedStyle(document.body).backgroundColor;
    console.log(`RGB aplicado: ${rgb}`);

})