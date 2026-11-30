async function loadData() {
    const RESQUEST = await fetch("https://api.tvmaze.com/shows");

    return await RESQUEST.json(); 
}

let dados = await loadData()
console.log(dados)

//mostrado os dados no html

let body = document.querySelector("body");

dados.forEach(element => {
    body.innerHTML+=`
    <div class = "container">
    <h1>${element.name}</h1>
    <img src = ${element.image.medium}>
    <p> ${element.status}</p>
    <p> ${element.genres}</p>
    <p> ${element.summary}</p>
    <p> ${element.language}</p>

    div
     
    `
});