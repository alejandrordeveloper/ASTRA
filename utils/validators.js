// Valida que el ID siga el patrón: 3 letras mayúsculas - 4 números - 1 símbolo
function validarIdNave(id) {
	// Ejemplo válido: XRR-4502@
	const regex = /^[A-Z]{3}-\d{4}[^\w\s]$/;
	return regex.test(id);
}

export { validarIdNave };