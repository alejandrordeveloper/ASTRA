class Nave {
    constructor(id, name, type, status, location, speed, fuel, capacity) {
        this.id = id || 1;
        this.name = name || "Nave 1";
        this.type = type || "Cargo";
        this.status = status || "Idle";
        this.location = location || "Earth";
        this.speed = speed || 200;
        this.fuel = fuel || 600;
        this.capacity = capacity || 500;
    }
    calcularConsumo(){

    }
}

class Carguero extends Nave {
    constructor(id, name, type, status, location, speed, fuel, capacity) {
        super(id, name, type, status, location, speed, fuel, capacity);
        this.tipoCarga = "General";
    }
}

class Exploradora extends Nave {
    constructor(id, name, type, status, location, speed, fuel, capacity) {
        super(id, name, type, status, location, speed, fuel, capacity);
        this.tipoExploracion = "Planetaria";
    }
}

class FleetManager {
    constructor() {
        this.naves = [];
    }
    agregarNave(nave) {
        this.naves.push(nave);
    }
    eliminarNave(id) {
        this.naves = this.naves.filter(nave => nave.id !== id);
    }
    listarNaves() {
        return this.naves;
    }
    encontrarNave(id) {
        return this.naves.find(nave => nave.id === id);
    }
    actualizarEstado(id, nuevoEstado) {
        const nave = this.encontrarNave(id);
        if (nave) {
            nave.status = nuevoEstado;
        }
    }
    reporteEstados() {
        return this.naves.map(nave => ({
            id: nave.id,
            name: nave.name,
            status: nave.status,
            fuel: nave.fuel
        }));
    }
    navesConPocoCombustible(fuel) {
        return this.naves.filter(nave => nave.fuel < fuel);
    }
    cargaTotal() {
        return this.naves.reduce((total, nave) => total + nave.capacity, 0);
    }
}


export { Nave, Carguero, Exploradora, FleetManager };