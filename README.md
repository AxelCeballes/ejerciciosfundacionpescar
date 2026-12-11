# ejerciciosfundacionpescar

Repositorio de ejercicios y proyectos integradores de **Fundación Pescar**.

Acá se organizan las entregas de cada módulo en carpetas independientes, de modo que el material de cada clase quede visible y ordenado dentro del repositorio.

## Contenido

| Módulo | Carpeta | Contenido |
|---|---|---|
| Módulo 1 | [`modulo-01-barber-rock`](modulo-01-barber-rock/) | Proyecto Integrador Módulo 1 — Barber Rock (PDF + diagrama) |
| Módulo 2 | [`modulo-02-motor-turnos`](modulo-02-motor-turnos/) | Motor de Datos y Decisiones para Barber Rock (JavaScript) |

## Estructura

```text
ejerciciosfundacionpescar/
├── modulo-01-barber-rock/
│   ├── Proyecto Integrador Módulo 1 - Barber Rock.pdf
│   ├── diagrama-proyecto-barber-rock.png
│   └── diagrama-proyecto-barber-rock.svg
├── modulo-02-motor-turnos/
│   └── motor_turnos.js
└── README.md
```

## Módulo 1 — Barber Rock

`modulo-01-barber-rock/Proyecto Integrador Módulo 1 - Barber Rock.pdf`

Proyecto integrador del Módulo 1, basado en el emprendimiento **Barber Rock** ("Tu estilo, tus reglas, tu actitud"). El PDF contiene la consigna y el desarrollo de la entrega.

### Diagrama del proyecto

El diagrama se incluye también como imagen aparte porque en el PDF no se visualiza bien:

- [`diagrama-proyecto-barber-rock.png`](modulo-01-barber-rock/diagrama-proyecto-barber-rock.png)
- [`diagrama-proyecto-barber-rock.svg`](modulo-01-barber-rock/diagrama-proyecto-barber-rock.svg) (vectorial, se puede ampliar sin perder calidad)

![Diagrama del proyecto Barber Rock](modulo-01-barber-rock/diagrama-proyecto-barber-rock.png)

## Módulo 2 — Motor de Datos y Decisiones

`modulo-02-motor-turnos/motor_turnos.js`

Implementación en JavaScript del motor que evalúa la reserva de turnos de Barber Rock.

### Diccionario de datos

Constantes de configuración:

- `NOMBRE_NEGOCIO`: nombre del emprendimiento (`"Barber Rock"`).
- `IVA_PORCENTAJE`: alícuota de IVA aplicada (`0.21`).

Variables del turno:

| Variable | Descripción |
|---|---|
| `nombreCliente` | Nombre del cliente que reserva |
| `telefonoCliente` | Teléfono de contacto |
| `servicioSeleccionado` | Servicio pedido (corte, barba, fade, etc.) |
| `precioBaseServicio` | Precio del servicio sin descuentos |
| `duracionMinutos` | Duración del servicio en minutos |
| `fechaTurno` | Fecha de la reserva |
| `horaTurno` | Hora de la reserva |
| `cuposDisponiblesDia` | Cupos libres para ese día |
| `esClienteVIP` | Indica si el cliente es VIP |
| `codigoCuponIngresado` | Cupón promocional ingresado |
| `agendaAbierta` | Indica si la agenda está habilitada |

### Reglas de negocio

1. **Autorización de la reserva (`&&`)**: el turno se confirma solo si hay cupos disponibles **y** la agenda está abierta (`cuposDisponiblesDia > 0 && agendaAbierta === true`). Al confirmarse, se descuenta un cupo.
2. **Cálculo de tarifas y descuentos (`||`)**: si el turno está confirmado y el cliente es VIP **o** ingresó el cupón `PROMO20` (`esClienteVIP === true || codigoCuponIngresado === "PROMO20"`), se aplica un **20%** de descuento.
3. **IVA**: sobre el subtotal con descuento se calcula el **21%** de IVA para obtener el total final a pagar.

El código usa `if/else`, operadores lógicos `&&` y `||`, y `template literals` para armar el resumen de la reserva por consola.

### Escenarios de prueba

| Escenario | Situación | Resultado esperado |
|---|---|---|
| **A** | Cliente estándar, cupo disponible, agenda abierta | Turno confirmado, sin descuento, con IVA |
| **B** | Cliente VIP con cupón `PROMO20` | Turno confirmado con 20% de descuento, con IVA |
| **C** | Sin cupos disponibles (`cuposDisponiblesDia = 0`) | Turno rechazado, sin emisión de cobro |

### Cómo ejecutarlo

Requiere Node.js instalado.

```bash
node modulo-02-motor-turnos/motor_turnos.js
```

La salida muestra por consola el detalle de cada escenario: autorización del turno, descuento aplicado, IVA y total final.

## Autor

Axel Ceballes — Fundación Pescar.
