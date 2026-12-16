
// Usamos el mismo nombre de host que la pagina para que se envie la cookie
const API = "http://" + window.location.hostname + ":3000";

const formulari = document.querySelector("#formulariLogin");
const missatgeError = document.querySelector("#missatgeError");

formulari.addEventListener("submit", async (event) => {

    // Evitamos que el formulario recargue la página
    event.preventDefault();

    // Recogemos los datos
    const email = document.querySelector("#email").value.trim();
    const contrasenya = document.querySelector("#contrasenya").value;

    const usuari = {
        email: email,
        password: contrasenya
    };

    try {

        // PETICIÓN POST: iniciar sesión
        const resposta = await fetch(API + "/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify(usuari)
        });

        const resultat = await resposta.json();

        // Comprobamos si las credenciales son correctas
        if (!resposta.ok) {
            missatgeError.textContent = resultat.error || "Error al iniciar sesión";
            return;
        }

        // Segun el rol vamos a una pagina o a otra
        if (resultat.usuari.rol === "professor") {
            window.location.href = "avaluacio.html";
        } else {
            window.location.href = "notes.html";
        }

    } catch (error) {

        console.error("Error:", error);
        missatgeError.textContent = "No se ha podido conectar con el servidor.";

    }

});
