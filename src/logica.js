// logica.js - Módulo de Estado

export let valorObjetivo = generarValorAleatorio();
export let intentos = 0;

function generarValorAleatorio() {
    return Math.floor(Math.random() * 100) + 1;
}

export function evaluarGanancia(gananciaIngresada) {
    intentos++;
    
    if (gananciaIngresada === valorObjetivo) {
        return { estado: 'exito', mensaje: '¡Señal estabilizada! Calibración perfecta.' };
    } else if (gananciaIngresada < valorObjetivo) {
        return { estado: 'bajo', mensaje: 'Ruido detectado: La ganancia es muy baja.' };
    } else {
        return { estado: 'alto', mensaje: 'Saturación: La ganancia es demasiado alta.' };
    }
}

export function reiniciarLogica() {
    valorObjetivo = generarValorAleatorio();
    intentos = 0;
}