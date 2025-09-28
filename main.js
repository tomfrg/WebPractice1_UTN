import { Serie } from "./serie.js";


const API_URL = "https://api.tvmaze.com/shows/";
let flagSeries = true;
let flagPaginaSiguiente = false;
const TOTAL_DIV = 6;
let numeradorDiv = 0;
let numberPag = 1;
let seriesObjects = [];

const siguienteBtn = document.getElementById("siguiente");
const anteriorBtn = document.getElementById("anterior");

const serieSeleccionada = document.getElementById("series");


async function traerSerie(serie){
    try{
        const response = await fetch(API_URL + serie);
        if(!response.ok){
            console.log("Error HTTP: "+response.status + response.statusText);
        }
        else{
            const sJson = await response.json(); 
            return sJson;
        }
    }
    catch(error){
        console.log("¡¡ Error !!");
        console.error(error);
    }
}

function iniciarlizadorListadoSeries(){
    if(flagSeries){
        paginaSiguiente();
    }
}

function crearDivSeries(serie,sectorHtml){
    document.querySelector(sectorHtml).appendChild(serie);
}

async function crearObjectoSerie(numeradorDiv) {
    let sJson = await traerSerie(numeradorDiv);
    let serie = new Serie(sJson.id, sJson.url, sJson.name, sJson.language, sJson.genres, sJson.image); 
    return serie;
}

async function paginaSiguiente(){
    if(flagPaginaSiguiente){
        numeradorDiv++; // pasa a la siguiente pag
        numberPag++;
    }
    else{
        flagPaginaSiguiente = true;
    }

    document.querySelector("#numberPag").textContent = numberPag;
    document.querySelector("#principal #series").innerHTML = ""; // limpia divs viejos

    let inicio = numeradorDiv * TOTAL_DIV + 1;
    let fin = inicio + TOTAL_DIV;

    seriesObjects.length = 0;
    for (let i = inicio; i < fin; i++) {
        pasarPag(i);
    }

}

async function paginaAnterior(){
    if(numberPag > 1){
        numberPag = numberPag - 1
    }
    else{
        
    }
    document.querySelector("#numberPag").textContent = numberPag;

    if (numeradorDiv === 0) {
        console.log("Ya estás en la primera página");
        return;
    }
    numeradorDiv--; // pasa a la anterior pagina
    document.querySelector("#principal #series").innerHTML = ""; // limpia divs

    let inicio = numeradorDiv * TOTAL_DIV + 1;
    let fin = inicio + TOTAL_DIV;

    seriesObjects.length = 0;
    for (let i = inicio; i < fin; i++) {
        pasarPag(i);
    }

}

async function pasarPag(i){
    let serie = await crearObjectoSerie(i);
    seriesObjects.push(serie);
    let div = serie.createHtmlElement();
    div.serieObj = serie; //guarda el objeto en el div
    crearDivSeries(div,"#principal #series");
}

function abrirSerie(event){
    let seleccion = seleccionarSerie(event);
    if(seleccion){
        window.location.href = "serie.html";
    }
}

function seleccionarSerie(event){
    if(event.target.tagName === "IMG" && event.target.closest(".serie")){
        let div = event.target.closest(".serie");
        const serieObj = div.serieObj;

        localStorage.setItem("serieSeleccionada", serieObj.toJsonString());
        return true;
    }
    else{
        return false;
    }
}

iniciarlizadorListadoSeries()

siguienteBtn.addEventListener("click", paginaSiguiente);
anteriorBtn.addEventListener("click", paginaAnterior);

serieSeleccionada.addEventListener("click", abrirSerie);

