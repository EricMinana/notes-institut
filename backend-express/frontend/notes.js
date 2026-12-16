const llistaModuls = document.querySelector("#llistaModuls");

async function carregarNotes() {
    try {
        await comprovarUsuari("alumne");

        const respostaModuls = await fetch(API + "/api/moduls", { credentials: "include" });
        const moduls = await respostaModuls.json();

        const respostaNotes = await fetch(API + "/api/notes/me", { credentials: "include" });
        const notes = await respostaNotes.json();

        for (const modul of moduls) {
            let textNota = "Sin evaluar";
            let textComentari = "-";

            // Buscamos si este modulo tiene nota
            for (const nota of notes) {
                if (nota.modulId === modul.id) {
                    textNota = nota.valor;
                    textComentari = nota.comentari;
                }
            }

            const caixa = document.createElement("div");
            caixa.innerText = modul.nom + "\nNota: " + textNota + "\nComentario: " + textComentari;
            llistaModuls.appendChild(caixa);
        }
    } catch (error) {
        missatge.textContent = "No se han podido cargar las notas.";
    }
}

carregarNotes();
