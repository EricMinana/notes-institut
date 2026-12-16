const llistaModuls = document.querySelector("#llistaModuls");

async function carregarNotes() {
    try {
        if (!await comprovarUsuari("alumne")) return;

        // Pedimos los modulos y las notas por separado
        const moduls = await peticio("/api/moduls");
        const notes = await peticio("/api/notes/me");

        if (moduls.length === 0) {
            missatge.textContent = "No estás matriculado en ningún módulo.";
        }

        for (const modul of moduls) {
            // Buscamos la nota de este modulo (puede que aun no tenga)
            const nota = notes.find(n => n.modulId === modul.id);

            const caixa = document.createElement("div");
            const titol = document.createElement("h2");
            const valor = document.createElement("p");
            const comentari = document.createElement("p");

            titol.textContent = modul.codi + " - " + modul.nom;
            valor.textContent = "Nota: " + (nota ? nota.valor : "Sin evaluar");
            comentari.textContent = "Comentario: " + (nota && nota.comentari ? nota.comentari : "-");

            caixa.append(titol, valor, comentari);
            llistaModuls.appendChild(caixa);
        }
    } catch (error) {
        missatge.textContent = "Error: " + error.message;
    }
}

carregarNotes();
