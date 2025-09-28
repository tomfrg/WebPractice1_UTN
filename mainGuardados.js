import { Serie } from "./serie.js";

const btnBorrarFav = document.getElementById("btnBorrarFav");
const serieSeleccionada = document.getElementById("serieMuestreoFav");


function mostrarFav(){
    let jsonFavoritos = localStorage.getItem("favoritos");
    let favoritos = JSON.parse(jsonFavoritos) || [];

    for(let value of favoritos){
        const serie = new Serie().createFromJsonString(value);
        const div = serie.createHtmlElement();
        div.serieObj = serie;
        
        document.querySelector("#serieMuestreoFav").appendChild(div);
    }
}

function seleccionarSerie(event){
    if(event.target.tagName === "IMG" && event.target.closest(".serie")){
        let div = event.target.closest(".serie");

        //quita la clase "seleccionada" de lo demas
        const todosDivs = document.querySelectorAll("#serieMuestreoFav .serie");
        todosDivs.forEach(d => d.classList.remove("seleccionada"));

        div.classList.add("seleccionada");

        const serieObj = div.serieObj; 
        localStorage.setItem("serieSeleccionada", serieObj.toJsonString());
        console.log(serieObj)
    }
}

function borrarFav(){
    let jsonSerieSeleccionada = localStorage.getItem("serieSeleccionada");
    let serieSeleccionada = JSON.parse(jsonSerieSeleccionada) || [];

    let jsonFavoritos = localStorage.getItem("favoritos");
    let favoritos = JSON.parse(jsonFavoritos) || [];

   for (let i in favoritos) { 
        const objFavoritos = new Serie().createFromJsonString(favoritos[i]);
        if (objFavoritos.id === serieSeleccionada.id) {
            favoritos.splice(i, 1); 
            console.log("Serie eliminada");
            break;                        
        }
    }
    localStorage.setItem("favoritos", JSON.stringify(favoritos));
}

btnBorrarFav.addEventListener("click", borrarFav);

serieSeleccionada.addEventListener("click", seleccionarSerie);

mostrarFav()


