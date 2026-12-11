// =========================================================================
// PROYECTO INTEGRADOR - MÓDULO 2: MOTOR DE DATOS Y DECISIONES DE TURNOS
// Emprendimiento: Barber Rock ("Tu estilo, tus reglas, tu actitud")
// =========================================================================

// 1. DICCIONARIO DE DATOS Y CONFIGURACIÓN INICIAL
const NOMBRE_NEGOCIO = "Barber Rock";
const IVA_PORCENTAJE = 0.21;

let nombreCliente = "Julián Galeano";
let telefonoCliente = "+5491122334455";
let servicioSeleccionado = "Corte clásico";
let precioBaseServicio = 8000;
let duracionMinutos = 30;
let fechaTurno = "2026-12-05";
let horaTurno = "17:30";
let cuposDisponiblesDia = 2;
let esClienteVIP = false;
let codigoCuponIngresado = "";
let agendaAbierta = true;

function evaluarTurnoBarberRock() {
    let turnoConfirmado = false;

    console.log("====================================================");
    console.log(`BIENVENIDO A ${NOMBRE_NEGOCIO.toUpperCase()}`);
    console.log("Tu estilo, tus reglas, tu actitud");
    console.log(`Procesando solicitud de turno para: ${nombreCliente} (${telefonoCliente})`);
    console.log("====================================================");

    // 2. REGLA DE NEGOCIO 1: AUTORIZACIÓN DE RESERVA (&&)
    if (cuposDisponiblesDia > 0 && agendaAbierta === true) {
        turnoConfirmado = true;
        cuposDisponiblesDia--;
        console.log(`[ÉXITO] Turno autorizado para el ${fechaTurno} a las ${horaTurno} hs. Cupos restantes hoy: ${cuposDisponiblesDia}`);
    } else {
        console.log("[RECHAZADO] Horario no disponible o agenda cerrada. Seleccione otra fecha u horario.");
    }

    // 3. REGLA DE NEGOCIO 2: CÁLCULO DE TARIFAS Y DESCUENTOS (||)
    if (turnoConfirmado === true) {
        let porcentajeDescuento = 0;

        if (esClienteVIP === true || codigoCuponIngresado === "PROMO20") {
            porcentajeDescuento = 0.20;
            console.log("[BENEFICIO] Se aplicó un 20% de descuento por cliente VIP o cupón PROMO20.");
        } else {
            console.log("[TARIFA ESTÁNDAR] El servicio se cotiza sin descuento promocional.");
        }

        const montoDescuento = precioBaseServicio * porcentajeDescuento;
        const subtotalConDescuento = precioBaseServicio - montoDescuento;
        const montoIva = subtotalConDescuento * IVA_PORCENTAJE;
        const totalFinal = subtotalConDescuento + montoIva;

        console.log("\n----------------------------------------------------");
        console.log(`RESUMEN DE RESERVA - ${NOMBRE_NEGOCIO.toUpperCase()}:`);
        console.log(`- Estado: Turno Confirmado (${turnoConfirmado})`);
        console.log(`- Cliente: ${nombreCliente} | Tel: ${telefonoCliente}`);
        console.log(`- Servicio: ${servicioSeleccionado} (${duracionMinutos} min)`);
        console.log(`- Fecha y Hora: ${fechaTurno} - ${horaTurno} hs.`);
        console.log(`- Precio Base: $${precioBaseServicio}`);
        console.log(`- Descuento Aplicado: -$${montoDescuento}`);
        console.log(`- IVA (21%): +$${montoIva}`);
        console.log(`- TOTAL FINAL A PAGAR: $${totalFinal}`);
        console.log("----------------------------------------------------\n");
    } else {
        console.log(`\nTurno Confirmado: ${turnoConfirmado}. Proceso finalizado sin emisión de cobro.\n`);
    }
}

// =========================================================================
// 4. ESCENARIOS DE PRUEBA OBLIGATORIOS
// =========================================================================

// Escenario A: Cliente estándar con cupo (Julián Galeano)
nombreCliente = "Julián Galeano";
telefonoCliente = "+5491122334455";
servicioSeleccionado = "Corte clásico";
precioBaseServicio = 8000;
duracionMinutos = 30;
fechaTurno = "2026-12-05";
horaTurno = "17:30";
cuposDisponiblesDia = 2;
esClienteVIP = false;
codigoCuponIngresado = "";
agendaAbierta = true;
evaluarTurnoBarberRock();

// Escenario B: Cliente VIP con descuento PROMO20
nombreCliente = "Julián Galeano";
telefonoCliente = "+5491122334455";
servicioSeleccionado = "Corte + perfilado de barba";
precioBaseServicio = 12000;
duracionMinutos = 45;
fechaTurno = "2026-12-05";
horaTurno = "18:15";
cuposDisponiblesDia = 5;
esClienteVIP = true;
codigoCuponIngresado = "PROMO20";
agendaAbierta = true;
evaluarTurnoBarberRock();

// Escenario C: Sin disponibilidad
nombreCliente = "Julián Galeano";
telefonoCliente = "+5491122334455";
servicioSeleccionado = "Corte degradado (Fade)";
precioBaseServicio = 10000;
duracionMinutos = 40;
fechaTurno = "2026-12-05";
horaTurno = "19:00";
cuposDisponiblesDia = 0;
esClienteVIP = false;
codigoCuponIngresado = "";
agendaAbierta = true;
evaluarTurnoBarberRock();
