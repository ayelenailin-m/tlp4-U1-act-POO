import Torneo from "./modelos/Torneo.js";
import Equipo from "./modelos/Equipo.js";
import Partido from "./modelos/Partido.js";
import ReglasDePuntaje from "./modelos/ReglasDePuntaje.js";

export default class GestorTorneo {
  constructor() {
    this.torneos = [];
  }

  crearTorneo(nombre) {
    const reglas = new ReglasDePuntaje();
    const torneo = new Torneo(
      nombre,
      "2025-08-01",
      "2025-08-30",
      "IPF",
      reglas
    );
    reglas.torneo = torneo;
    this.torneos.push(torneo);
    return torneo;
  }
}
