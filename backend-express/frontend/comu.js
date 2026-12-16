// Funciones que usan las dos paginas privadas

const API = "http://" + window.location.hostname + ":3000";

const missatge = document.querySelector("#missatge");

// Hace una peticion a la API y devuelve el JSON
async function peticio(ruta, opcions = {}) {

    // credentials sirve para que se envie la cookie con el token
    opcions.credentials = "include";

    const resposta = await fetch(API + ruta, opcions);
    const dades = await resposta.json();

    // Si no hay sesion volvemos al login
    if (resposta.status === 401) {
        window.location.href = "login.html";
    }

    if (!resposta.ok) {
        throw new Error(dades.error);
    }

    return dades;
}

// Comprueba que hay sesion y que el rol es el correcto
async function comprovarUsuari(rol) {
    const usuari = await peticio("/api/auth/me");

    if (usuari.rol !== rol) {
        window.location.href = "login.html";
        return false;
    }

    // El token no guarda siempre el nombre, por eso usamos el email si falta
    document.querySelector("#nomUsuari").textContent = usuari.nom || usuari.email;
    return true;
}

document.querySelector("#tancarSessio").addEventListener("click", async () => {
    try {
        await peticio("/api/auth/logout", { method: "POST" });
        window.location.href = "login.html";
    } catch (error) {
        missatge.textContent = "No se ha podido cerrar la sesion.";
    }
});
