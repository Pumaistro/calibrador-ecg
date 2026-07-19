// main.js - Módulo de Interfaz Gráfica (DOM)
import { evaluarGanancia, reiniciarLogica, intentos } from './logica.js';

// Referencias al DOM
const inputGanancia = document.getElementById('input-ganancia');
const btnCalibrar = document.getElementById('btn-calibrar');
const btnReiniciar = document.getElementById('btn-reiniciar');
const mensajeFeedback = document.getElementById('mensaje-feedback');
const contadorIntentos = document.getElementById('contador-intentos');
const listaIntentos = document.getElementById('lista-intentos');

// Procesar el intento del usuario
const procesarCalibracion = () => {
    const valorIngresado = parseInt(inputGanancia.value);

    // Validación de entrada
    if (isNaN(valorIngresado) || valorIngresado < 1 || valorIngresado > 100) {
        mensajeFeedback.textContent = "⚠️ Error: Ingresa un valor válido entre 1 y 100.";
        mensajeFeedback.style.color = "#d32f2f";
        return;
    }

    // Usamos la lógica importada del módulo
    const resultado = evaluarGanancia(valorIngresado);

    // Actualizamos el DOM basado en la respuesta
    mensajeFeedback.textContent = resultado.mensaje;
    contadorIntentos.textContent = intentos;

    // Colores dinámicos
    if (resultado.estado === 'exito') {
        mensajeFeedback.style.color = "#388e3c";
        btnCalibrar.classList.add('hidden');
        btnReiniciar.classList.remove('hidden');
        inputGanancia.disabled = true;
    } else {
        mensajeFeedback.style.color = "#f57c00";
    }

    // Funcionalidad Adicional: Agregar al registro de trazabilidad
    const nuevoRegistro = document.createElement('li');
    nuevoRegistro.textContent = `Ajuste #${intentos}: Ganancia de ${valorIngresado} - ${resultado.estado.toUpperCase()}`;
    // Insertamos al principio de la lista
    listaIntentos.insertBefore(nuevoRegistro, listaIntentos.firstChild);
    
    inputGanancia.value = '';
    inputGanancia.focus();
};

// Reiniciar la interfaz y la lógica
const reiniciarInterfaz = () => {
    reiniciarLogica();
    
    mensajeFeedback.textContent = "Esperando ingreso de datos...";
    mensajeFeedback.style.color = "#2c3e50";
    contadorIntentos.textContent = "0";
    listaIntentos.innerHTML = ''; // Limpiar historial
    
    inputGanancia.disabled = false;
    inputGanancia.value = '';
    
    btnCalibrar.classList.remove('hidden');
    btnReiniciar.classList.add('hidden');
    inputGanancia.focus();
};

// Event Listeners
btnCalibrar.addEventListener('click', procesarCalibracion);
btnReiniciar.addEventListener('click', reiniciarInterfaz);

// Permitir el uso de la tecla Enter
inputGanancia.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        procesarCalibracion();
    }
});