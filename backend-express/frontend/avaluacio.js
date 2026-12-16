const formulari = document.querySelector("#formulariNota");
const selectAlumne = document.querySelector("#alumne");
const selectModul = document.querySelector("#modul");
const inputValor = document.querySelector("#valor");
const inputComentari = document.querySelector("#comentari");

// Rellena los desplegables de alumnos y modulos
async function carregarPagina() {
    try {
        await comprovarUsuari("professor");

        const respostaAlumnes = await fetch(API + "/api/notes/me/alumnes", { credentials: "include" });
        const alumnes = await respostaAlumnes.json();

        for (const alumne of alumnes) {
            selectAlumne.add(new Option(alumne.nom, alumne.id));
        }

        const respostaModuls = await fetch(API + "/api/moduls", { credentials: "include" });
        const moduls = await respostaModuls.json();

        for (const modul of moduls) {
            selectModul.add(new Option(modul.nom, modul.id));
        }

        await mostrarNota();
    } catch (error) {
        missatge.textContent = "No se han podido cargar los datos.";
    }
}

// Pone en el formulario la nota que ya tiene el alumno
async function mostrarNota() {
    inputValor.value = "";
    inputComentari.value = "";
    missatge.textContent = "";

    const resposta = await fetch(API + "/api/notes/alumnes/" + selectAlumne.value, { credentials: "include" });
    const notes = await resposta.json();

    for (const nota of notes) {
        if (nota.modulId == selectModul.value) {
            inputValor.value = nota.valor;
            inputComentari.value = nota.comentari;
        }
    }
}

selectAlumne.addEventListener("change", mostrarNota);
selectModul.addEventListener("change", mostrarNota);

// Guardar la nota
formulari.addEventListener("submit", async (event) => {
    event.preventDefault();

    const ruta = "/api/notes/alumnes/" + selectAlumne.value + "/moduls/" + selectModul.value;

    const resposta = await fetch(API + ruta, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ valor: inputValor.value, comentari: inputComentari.value })
    });
    const resultat = await resposta.json();

    if (resposta.ok) {
        missatge.textContent = "Nota guardada.";
    } else {
        missatge.textContent = resultat.error;
    }
});

carregarPagina();
