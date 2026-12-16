const selectAlumne = document.querySelector("#alumne");
const llistaModuls = document.querySelector("#llistaModuls");

// Modulos que imparte el profesor
let moduls = [];

async function carregarPagina() {
    try {
        if (!await comprovarUsuari("professor")) return;

        moduls = await peticio("/api/moduls");
        const alumnes = await peticio("/api/notes/me/alumnes");

        for (const alumne of alumnes) {
            const opcio = document.createElement("option");
            opcio.value = alumne.id;
            opcio.textContent = alumne.nom;
            selectAlumne.appendChild(opcio);
        }

        if (alumnes.length === 0) {
            missatge.textContent = "No tienes alumnos asignados.";
        } else {
            await mostrarNotes();
        }
    } catch (error) {
        missatge.textContent = "Error: " + error.message;
    }
}

// Muestra un formulario por cada modulo para el alumno elegido
async function mostrarNotes() {
    const alumneId = selectAlumne.value;
    const notes = await peticio("/api/notes/alumnes/" + alumneId);

    llistaModuls.innerHTML = "";

    for (const modul of moduls) {
        const nota = notes.find(n => n.modulId === modul.id);

        const formulari = document.createElement("form");
        const titol = document.createElement("h2");
        titol.textContent = modul.codi + " - " + modul.nom;

        const valor = document.createElement("input");
        valor.type = "number";
        valor.min = 0;
        valor.max = 10;
        valor.step = 0.01;
        valor.required = true;
        valor.placeholder = "Nota (0-10)";

        const comentari = document.createElement("textarea");
        comentari.maxLength = 500;
        comentari.placeholder = "Comentario";

        // Si ya tiene nota la ponemos en los campos
        if (nota) {
            valor.value = nota.valor;
            comentari.value = nota.comentari;
        }

        const boto = document.createElement("button");
        boto.textContent = "Guardar";

        formulari.append(titol, valor, comentari, boto);
        llistaModuls.appendChild(formulari);

        formulari.addEventListener("submit", async (event) => {
            event.preventDefault();

            try {
                await peticio("/api/notes/alumnes/" + alumneId + "/moduls/" + modul.id, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ valor: valor.value, comentari: comentari.value })
                });
                missatge.textContent = "Nota de " + modul.codi + " guardada.";
            } catch (error) {
                missatge.textContent = "Error: " + error.message;
            }
        });
    }
}

selectAlumne.addEventListener("change", async () => {
    missatge.textContent = "";
    try {
        await mostrarNotes();
    } catch (error) {
        llistaModuls.innerHTML = "";
        missatge.textContent = "Error: " + error.message;
    }
});

carregarPagina();
