// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = [];

function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim(); // CORREGIDO: input.value

    if (nombre === "") return; // evita agregar nombres vacíos
    if (amigos.includes(nombre)) return; // evita duplicados

    amigos.push(nombre);
    input.value = ""; // limpia el input

    mostrarListaAmigos();
}

function mostrarListaAmigos() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";
    amigos.forEach(amigo => {
        const li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

function sortearAmigo() {
    if (amigos.length < 2) return; // necesita al menos 2 amigos

    // Mezcla el array de amigos
    let sorteados = [...amigos];
    sorteados.sort(() => Math.random() - 0.5);

    // Evita que alguien se asigne a sí mismo
    for (let i = 0; i < amigos.length; i++) {
        if (amigos[i] === sorteados[i]) {
            // Si ocurre, vuelve a mezclar y reinicia el sorteo
            return sortearAmigo();
        }
    }

    // Muestra los resultados
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = "";
    amigos.forEach((amigo, i) => {
        const li = document.createElement("li");
        li.textContent = `${amigo} → ${sorteados[i]}`;
        resultado.appendChild(li);
    });
}
