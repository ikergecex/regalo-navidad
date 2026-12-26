const boton = document.getElementById("boton-comenzar");

const pantallaInicio = document.querySelector(".pantalla-inicio");

const pantallaRegalos = document.getElementById("pantalla-regalos");

const ventanaRegalo = document.getElementById("ventana-regalo");

let regalosAbiertos = [false, false, false];


boton.addEventListener("click", function() {

    pantallaInicio.style.display = "none";

    pantallaRegalos.style.display = "flex";

});


function abrirRegalo(numero) {

    let titulo;
    let imagen;
    let mensaje;

    if (numero === 1) {

        titulo = "Tú mañana";

        imagen = "imagenes/foto1.jpg";

        mensaje = "🎄🎄🎄🎄🎄🎄";

    } else if (numero === 2) {

        titulo = "Tú hoy";

        imagen = "imagenes/foto2.jpeg";

        mensaje = "🎄🎄🎄🎄🎄🎄";

    } else if (numero === 3) {

        titulo = "Tú ayer";

        imagen = "imagenes/foto3.jpg";

        mensaje = "🎄🎄🎄🎄🎄🎄";

    }

    document.getElementById("titulo-regalo").textContent = titulo;

    document.getElementById("imagen-regalo").src = imagen;

    document.getElementById("mensaje-regalo").textContent = mensaje;

    if (regalosAbiertos[numero - 1] === false) {

        regalosAbiertos[numero - 1] = true;

        actualizarContador();

        const regalo = document.getElementById("regalo" + numero);

        regalo.classList.add("descubierto");

        regalo.textContent = "🎉";

    }

    ventanaRegalo.style.display = "flex";

}


function cerrarRegalo() {

    ventanaRegalo.style.display = "none";

}

const contenedorNieve = document.getElementById("nieve");

function crearNieve() {

    for (let i = 0; i < 50; i++) {

        const copo = document.createElement("div");

        copo.classList.add("copo");

        copo.textContent = "❄";

        copo.style.left = Math.random() * 100 + "%";

        copo.style.fontSize = (Math.random() * 15 + 10) + "px";

        copo.style.animationDuration = (Math.random() * 5 + 5) + "s";

        copo.style.animationDelay = (Math.random() * -10) + "s";

        contenedorNieve.appendChild(copo);

    }

}

crearNieve();

function actualizarContador() {

    let contador = 0;

    for (let i = 0; i < regalosAbiertos.length; i++) {

        if (regalosAbiertos[i] === true) {

            contador++;

        }

    }

    document.getElementById("contador").textContent =
        "Regalos descubiertos: " + contador + " / 3";
    if (contador === 3) {
        document.getElementById("boton-minijuego").style.display = "block";
    }

}

const botonMinijuego = document.getElementById("boton-minijuego");

const pantallaJuego = document.getElementById("pantalla-juego");

botonMinijuego.addEventListener("click", function() {

    pantallaRegalos.style.display = "none";

    pantallaJuego.style.display = "flex";

    dibujarJuego();

});

const canvas = document.getElementById("tablero");
const ctx = canvas.getContext("2d");

const tamaño = 40;

const niveles = [

    {
        nombre: "Nivel 1",

        mapa: [
            "...............",
            "...............",
            "...............",
            "...............",
            "...............",
            "...............",
            "...............",
            ".......####....",
            "...............",
            "###############"
        ],

        gusano: [
            { x: 3, y: 8 },
            { x: 2, y: 8 },
            { x: 1, y: 8 }
        ],

        manzana: { x: 8, y: 6 },

        portal: { x: 13, y: 8 }
    },

    {
        nombre: "Nivel 2",

        mapa: [
            "...............",
            "...............",
            "...............",
            "...............",
            "...............",
            "...............",
            ".........####..",
            "...............",
            ".....###.......",
            "###############"
        ],

        gusano: [
            { x: 3, y: 8 },
            { x: 2, y: 8 },
            { x: 1, y: 8 }
        ],

        manzana: { x: 10, y: 5 },

        portal: { x: 2, y: 8 }
    }

];

let nivelActual = 0;

let nivel;
let gusano;
let manzana;
let portal;

let manzanaComida = false;
let juegoCompletado = false;

let ultimaCola = null;

function cargarNivel(numero) {

    nivelActual = numero;

    const datos = niveles[nivelActual];

    nivel = datos.mapa;

    gusano = datos.gusano.map(function(segmento) {
        return {
            x: segmento.x,
            y: segmento.y
        };
    });

    manzana = { ...datos.manzana };
    portal = { ...datos.portal };

    manzanaComida = false;
    juegoCompletado = false;

    ultimaCola = null;

    document.getElementById("nombre-nivel").textContent =
        datos.nombre;

    document.getElementById("estado-juego").textContent =
        "Cómete la manzana y llega al portal.";

    document.getElementById("siguiente-nivel").style.display =
        "none";

    dibujarJuego();

}

function esBloque(x, y) {

    if (
        x < 0 ||
        x >= 15 ||
        y < 0 ||
        y >= 10
    ) {
        return true;
    }

    return nivel[y][x] === "#";

}

function gusanoApoyado() {

    for (let segmento of gusano) {

        if (esBloque(segmento.x, segmento.y + 1)) {
            return true;
        }

    }

    return false;

}

function comprobarObjetivos(yaCrecio = false) {

    const cabeza = gusano[0];

    if (
        !manzanaComida &&
        cabeza.x === manzana.x &&
        cabeza.y === manzana.y
    ) {

        manzanaComida = true;

        if (!yaCrecio && ultimaCola !== null) {

            gusano.push({
                x: ultimaCola.x,
                y: ultimaCola.y
            });

        }

        document.getElementById("estado-juego").textContent =
            "¡Manzana conseguida! Busca el portal";

    }

    if (
        manzanaComida &&
        !juegoCompletado &&
        cabeza.x === portal.x &&
        cabeza.y === portal.y
    ) {

        completarNivel();

    }

}

function completarNivel() {

    juegoCompletado = true;

    if (nivelActual < niveles.length - 1) {

        document.getElementById("estado-juego").textContent =
            "🎉 Ere un six seven. Nivel completado";

        document.getElementById("siguiente-nivel").style.display =
            "inline-block";

    } else {

        document.getElementById("estado-juego").textContent =
            "🎄❤️ ¡Has completado El Gusanillo Navideño! ❤️🎄";

        setTimeout(function() {

        pantallaJuego.style.display = "none";

        document.getElementById("pantalla-final").style.display = "flex";

        }, 2000);

    }

}

function moverGusano(dx, dy) {

    if (juegoCompletado) {
        return;
    }

    const cabeza = gusano[0];

    const nuevaCabeza = {
        x: cabeza.x + dx,
        y: cabeza.y + dy
    };

    if (esBloque(nuevaCabeza.x, nuevaCabeza.y)) {
        return;
    }

    const comeManzana =
        !manzanaComida &&
        nuevaCabeza.x === manzana.x &&
        nuevaCabeza.y === manzana.y;

    const cuerpoAComprobar = comeManzana
        ? gusano
        : gusano.slice(0, -1);

    for (let segmento of cuerpoAComprobar) {

        if (
            segmento.x === nuevaCabeza.x &&
            segmento.y === nuevaCabeza.y
        ) {
            return;
        }

    }

    ultimaCola = {
        ...gusano[gusano.length - 1]
    };

    gusano.unshift(nuevaCabeza);

    if (!comeManzana) {
        gusano.pop();
    }

    comprobarObjetivos(comeManzana);

    dibujarJuego();

}

function aplicarGravedad() {

    if (juegoCompletado || gusanoApoyado()) {
        return;
    }

    for (let segmento of gusano) {

        if (esBloque(segmento.x, segmento.y + 1)) {
            return;
        }

    }

    ultimaCola = {
        ...gusano[gusano.length - 1]
    };

    for (let segmento of gusano) {
        segmento.y++;
    }

    comprobarObjetivos();

    dibujarJuego();

}

setInterval(function() {

    if (pantallaJuego.style.display === "flex") {

        aplicarGravedad();

    }

}, 250);

function dibujarJuego() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Fondo

    ctx.fillStyle = "#a8d8ff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Plataformas

    for (let fila = 0; fila < nivel.length; fila++) {

        for (let columna = 0; columna < nivel[fila].length; columna++) {

            if (nivel[fila][columna] === "#") {

                const x = columna * tamaño;
                const y = fila * tamaño;

                ctx.fillStyle = "#795548";
                ctx.fillRect(x, y, tamaño, tamaño);

                ctx.fillStyle = "#ffffff";
                ctx.fillRect(x, y, tamaño, 8);

            }

        }

    }

    // Manzana

    ctx.font = "32px Arial";

    if (!manzanaComida) {

        ctx.fillText(
            "🍎",
            manzana.x * tamaño + 3,
            (manzana.y + 1) * tamaño - 5
        );

    }

    // Portal

    ctx.fillText(
        "✨",
        portal.x * tamaño + 3,
        (portal.y + 1) * tamaño - 5
    );

    // Gusano

    for (let i = gusano.length - 1; i >= 0; i--) {

        const segmento = gusano[i];

        const x = segmento.x * tamaño + tamaño / 2;
        const y = segmento.y * tamaño + tamaño / 2;

        ctx.beginPath();

        ctx.arc(
            x,
            y,
            tamaño / 2 - 3,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = i === 0 ? "#388e3c" : "#66bb6a";

        ctx.fill();

        ctx.strokeStyle = "#2e7d32";
        ctx.lineWidth = 2;
        ctx.stroke();

    }

    // Ojos de la cabeza

    const cabeza = gusano[0];

    const cabezaX = cabeza.x * tamaño;
    const cabezaY = cabeza.y * tamaño;

    ctx.fillStyle = "white";

    ctx.beginPath();
    ctx.arc(cabezaX + 14, cabezaY + 14, 5, 0, Math.PI * 2);
    ctx.arc(cabezaX + 27, cabezaY + 14, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "black";

    ctx.beginPath();
    ctx.arc(cabezaX + 15, cabezaY + 14, 2, 0, Math.PI * 2);
    ctx.arc(cabezaX + 28, cabezaY + 14, 2, 0, Math.PI * 2);
    ctx.fill();

}

document.addEventListener("keydown", function(event) {

    if (pantallaJuego.style.display !== "flex") {
        return;
    }

    let dx = 0;
    let dy = 0;

    switch (event.key.toLowerCase()) {

        case "w":
            dy = -1;
            break;

        case "s":
            dy = 1;
            break;

        case "a":
            dx = -1;
            break;

        case "d":
            dx = 1;
            break;

        default:
            return;
    }

    event.preventDefault();

    moverGusano(dx, dy);

});

document.getElementById("reiniciar-juego").addEventListener("click", function() {

    cargarNivel(nivelActual);

});

document.getElementById("siguiente-nivel").addEventListener("click", function() {

    if (nivelActual + 1 < niveles.length) {

        cargarNivel(nivelActual + 1);

    }

});

cargarNivel(0);

document.getElementById("arriba").addEventListener("click", function() {
    moverGusano(0, -1);
});

document.getElementById("abajo").addEventListener("click", function() {
    moverGusano(0, 1);
});

document.getElementById("izquierda").addEventListener("click", function() {
    moverGusano(-1, 0);
});

document.getElementById("derecha").addEventListener("click", function() {
    moverGusano(1, 0);
});
