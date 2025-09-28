/**
 * Class Serie
 * @param {number} id id
 * @param {string} url url
 * @param {string} name name
 * @param {string} lenguage lenguage
 * @param {Array} generes generes
 * @param {string} image image
*/

export class Serie{
    id;
    url;
    name;
    lenguage;
    generes;
    image;

    constructor(id,url,name,lenguage,generes,image){
        this.id = id;
        this.url = url;
        this.name = name;
        this.lenguage = lenguage;
        this.generes = generes;
        this.image = image;
    }

    toJsonString(){
        const cadenaJSON = JSON.stringify(this);
        return cadenaJSON
    }

    createFromJsonString(json){
        const obj = JSON.parse(json);
        return new Serie(obj.id, obj.url, obj.name, obj.lenguage, obj.generes, obj.image);
    }

    createHtmlElement(){
        let nuevoDiv = document.createElement("div");
        let nuevoDivImg = document.createElement("img");
        let nuevoTexto = document.createElement("p");

        // atributos para guardar datos del objeto
        //nuevoDiv.dataset.id = this.id;
        //nuevoDiv.dataset.name = this.name;
        
        nuevoDiv.classList.add("serie");

        nuevoDivImg.src = this.image.medium;
        nuevoDivImg.alt = this.name;

        nuevoDiv.textContent = this.id+" - Name: "+ this.name+". Lenguage: "+this.lenguage+". Generes: "+this.generes;

        nuevoDiv.appendChild(nuevoDivImg);
        nuevoDiv.appendChild(nuevoTexto);

        //nuevoDiv.appendChild(nuevoDivImg);

        return nuevoDiv;
        //document.querySelector("#principal #series").appendChild(nuevoDiv);
    }

    guardarSerie() {
        let jsonFavoritos = localStorage.getItem("favoritos");
        let favoritos = JSON.parse(jsonFavoritos) || [];

        for(let value of favoritos){
            const obj = new Serie().createFromJsonString(value);
            if(obj.name === this.name || obj.id === this.id){
                return false;
            }
        }

        favoritos.push(this.toJsonString());

        localStorage.setItem("favoritos", JSON.stringify(favoritos));
        return true;
    }

}

