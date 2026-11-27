async function load() {
    const REQUEST = await fetch("https://api.tvmaze.com/shows");
    return await REQUEST.json();
}

let dados = await load();

console.log(dados);

let body = document.querySelector("body");

body.innerHTML = '<div class="container"></div>';

let container = document.querySelector(".container");

dados.forEach(element => {

    container.innerHTML += `
        <div class="fruta">
            <h3>${element.name}</h3>
            <p>Fruta do tipo ${element.language}</p>
            <img src="${element.image.medium}">
            <p>
        </div>
    `;

});