import { Serie } from "./serie.js";

let btnGuardarFav = document.getElementById("btnGuardarFav");

let serie = serieSeleccionada()


function serieSeleccionada(){
    let json = localStorage.getItem("serieSeleccionada");
    const serie = new Serie().createFromJsonString(json);

    document.querySelector("#serieMuestreo").appendChild(serie.createHtmlElement());
    return serie;
}

function guardasrSerie(serie) {
    let jsonFavoritos = localStorage.getItem("favoritos");
    let favoritos = JSON.parse(jsonFavoritos) || [];

    for(let value of favoritos){
        const obj = new Serie().createFromJsonString(value);
        if(obj.name === serie.name || obj.id === serie.id){
            return false;
        }
    }

    favoritos.push(serie.toJsonString());

    localStorage.setItem("favoritos", JSON.stringify(favoritos));
    return true;
}

btnGuardarFav.addEventListener("click", () => serie.guardarSerie());













