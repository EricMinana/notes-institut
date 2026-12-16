const API = "http://" + window.location.hostname + ":3000";
const missatge = document.querySelector("#missatge");

// Comprueba que hay sesion y que el rol es el correcto
async function comprovarUsuari(rol) {
    const resposta = await fetch(API + "/api/auth/me", { credentials: "include" });
    const usuari = await resposta.json();

    if (!resposta.ok || usuari.rol !== rol) {
        window.location.href = "login.html";
        return;
    }

    document.querySelector("#nomUsuari").textContent = usuari.email;
}

// Cerrar sesion
document.querySelector("#tancarSessio").addEventListener("click", async () => {
    await fetch(API + "/api/auth/logout", { method: "POST", credentials: "include" });
    window.location.href = "login.html";
});
