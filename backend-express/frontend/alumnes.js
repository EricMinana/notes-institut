console.log("Running script...");

const button1 = document.querySelector("#cridarAPIAlumnes");
const divAlumnes = document.querySelector("#llistaAlumnes");

button1.addEventListener("click", async () => {
    divAlumnes.innerHTML="";
    console.log("button clicked!");
    
    const resposta = await fetch("http://localhost:3000/alumnes", {
        method: "GET"
    });
    
    console.log("Hem rebut la informació");
    
    const jsonAlumnes = await resposta.json();
    
    divAlumnes.innerHTML = "";
    const llistaOrdenada = document.createElement('ol');

    for (const alumne of jsonAlumnes) {
        const itemAlumne = document.createElement('li');
        itemAlumne.innerText = `${alumne.nom} - ${alumne.curs}`; 
        llistaOrdenada.appendChild(itemAlumne);
    }
    
    divAlumnes.appendChild(llistaOrdenada);
    console.log(llistaOrdenada)
});