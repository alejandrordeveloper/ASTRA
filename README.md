# ASTRA - Stellar Control & Logistics System

## Project Overview

ASTRA is a JavaScript-based simulation system for managing a fictional space fleet. It integrates object-oriented programming, real API consumption, validation with Regex, asynchronous simulations, and recursive logic to provide a robust logistics engine for interstellar operations.

## Features
- **Object-Oriented Design:** Classes for ships (`Nave`), with inheritance for `Carguero` (Cargo) and `Exploradora` (Explorer) types.
- **Fleet Management:** Centralized fleet manager to add, remove, update, and report on ships.
- **Inventory Mock Data:** Ships are loaded from a mock inventory for testing and simulation.
- **Validation:** Regex-based validation for ship IDs (pattern: 3 uppercase letters, 4 digits, 1 symbol, e.g., `XRR-4502@`).
- **NASA API Integration:** Fetches real data (e.g., Astronomy Picture of the Day) using async/await and error handling.
- **Asynchronous Simulation:** Simulates ship journeys using Promises, setTimeout, and Promise.all, with a final mission log.
- **Recursive Subsystem Scan:** Recursively checks nested ship subsystems for failures.

## Project Structure

- `app.js` — Main orchestrator, imports all modules and runs the simulation.
- `core/FleetManager.js` — Fleet management classes and logic.
- `data/mockInventory.js` — Mock data for ships.
- `utils/validators.js` — Regex validation functions.
- `utils/subsystemScanner.js` — Recursive subsystem scan function.
- `api/spaceService.js` — NASA API fetch logic.

## How to Run

1. Make sure you have Node.js installed.
2. In the project root, run:
	```
	node app.js
	```
3. The console will display:
	- Subsystem scan results
	- NASA API data
	- Ship journey simulation and final mission log

## Example Output

```
Detected failures: [
  'Failure detected at: propulsion > engine2 > status',
  'Failure detected at: navigation > radar > status'
]
NASA Data: { ... }
Ship Nave 1 (CAR-0001@) is traveling...
Ship Nave 1 (EXP-0002#) is traveling...

===== FINAL LOG =====
Ship: Nave 1 (CAR-0001@) | Status: Arrived at destination
Ship: Nave 1 (EXP-0002#) | Status: Arrived at destination
====================
```

## Requirements
- Node.js 14+
- Internet connection (for NASA API)

## Author
Developed as a final JavaScript project for educational purposes.
