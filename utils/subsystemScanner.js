// utils/subsystemScanner.js
export function escanearSubsistemas(sistema, ruta = "") {
    let fallos = [];
    for (const clave in sistema) {
        const valor = sistema[clave];
        const nuevaRuta = ruta ? `${ruta} > ${clave}` : clave;
        if (typeof valor === "object" && valor !== null) {
            fallos = fallos.concat(escanearSubsistemas(valor, nuevaRuta));
        } else if (clave === "status" && (valor === "error" || valor === "fail")) {
            fallos.push(`Fallo detectado en: ${nuevaRuta}`);
        }
    }
    return fallos;
}