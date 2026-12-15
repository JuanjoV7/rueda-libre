console.log("Rueda Libre JS v0.1 cargado");

const tarifaUrbanaHora = 10_000;
const tarifaUrbanaMediodia = 30_000;
const tarifaUrbanaDia = 50_000;

const tarifaMontañaHora = 15_000;
const tarifaMontañaMediodia = 45_000;
const tarifaMontañaDia = 70_000;

const tarifaElectricaHora = 25_000;
const tarifaElectricaMediodia = 70_000;
const tarifaElectricaDia = 110_000;

console.table({
  tarifaUrbanaHora,
  tarifaUrbanaMediodia,
  tarifaUrbanaDia,
  tarifaMontañaHora,
  tarifaMontañaMediodia,
  tarifaMontañaDia,
  tarifaElectricaHora,
  tarifaElectricaMediodia,
  tarifaElectricaDia,
});

let cantidad = 2;
const total = cantidad * tarifaElectricaMediodia;

console.log(`Cotización: ${cantidad} bicicletas eléctricas por medio día = $${total.toLocaleString("es-CO")}`);


