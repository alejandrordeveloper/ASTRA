//Importar módulos y clases necesarias
import { Nave, FleetManager, Exploradora, Carguero } from "./core/FleetManager.js";
import inventarioNaves from "./data/mockInventory.js";
import { ApiNasa } from "./api/spaceService.js";
import { validarIdNave } from "./utils/validators.js";
import { escanearSubsistemas } from "./utils/subsystemScanner.js";

//Llamar a la función de escaneo de subsistemas con un ejemplo de sistema
const fallosDetectados = escanearSubsistemas({
    propulsion: {
        engine1: { status: "ok" },
        engine2: { status: "fail" }
    },
    navigation: {
        gps: { status: "ok" },
        radar: { status: "error" }
    }
});

console.log("Fallos detectados:", fallosDetectados);


//Inicializar el gestor de flota
const fleetManager = new FleetManager();
//Cargar naves desde el inventario simulado
inventarioNaves.forEach(naveData => {
    const { id, name, type, status, location, speed, fuel, capacity } = naveData;
    if (validarIdNave(id)) {
        let nave;
        if (type === "Carguero") {
            nave = new Carguero(id, name, type, status, location, speed, fuel, capacity);
        } else if (type === "Exploradora") {
            nave = new Exploradora(id, name, type, status, location, speed, fuel, capacity);
        } else {
            nave = new Nave(id, name, type, status, location, speed, fuel, capacity);
        }
        fleetManager.agregarNave(nave);
    } else {
        console.error(`ID de nave inválido: ${id}`);
    }
});

//Ejemplo de uso de la API de NASA
await ApiNasa("2024-06-01")
    .then(data => {
        console.log("Datos de la NASA:", data);
    })
    .catch(error => {
        console.error("Error al obtener datos de la NASA:", error);
    });

//Simulación de operaciones con la flota

function travelSimulation(nave) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log(`Nave ${nave.name} (${nave.id}) está viajando...`);
            resolve({ ...nave, resultado: "Llegó a destino" });
        }, 2000);
    });
}


const travelFleet = fleetManager.listarNaves().slice(0, 2); // Selecciona las primeras 2 naves para la simulación

Promise.all(travelFleet.map(nave => travelSimulation(nave)))
    .then(resultados => {
        console.log("\n===== BITÁCORA FINAL =====");
        resultados.forEach(({ name, id, resultado, ...rest }) => {
            console.log(`Nave: ${name} (${id}) | Estado: ${resultado}`);
            // Puedes mostrar más datos usando ...rest si lo deseas
        });
        console.log("========================\n");
    })
    .catch(error => {
        console.error("Error en las simulaciones de viaje:", error);
    });