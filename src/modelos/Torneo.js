import Evento from "./Evento.js";

export default class Torneo extends Evento {
  constructor(nombre, fechaInicio, fechaFin, lugar, reglasPuntuacion) {
    super(nombre, fechaInicio, fechaFin, lugar);
    this.partidos = [];
    this.posiciones = new Map(); // equipo -> puntos
    this.reglasPuntuacion = reglasPuntuacion;
  }

  agregarEquipo(equipo) {
    this.equipos.push(equipo);
    if (!this.posiciones.has(equipo)) {
      this.posiciones.set(equipo, 0);
    }
  }

  programarPartido(partido) {
    this.partidos.push(partido);
  }

  actualizarPosiciones() {
    this.posiciones.clear();
    this.equipos.forEach((eq) => this.posiciones.set(eq, 0));
    this.partidos.forEach((p) => {
      if (p.resultado) p.aplicarReglasPuntuacion();
    });
  }

  mostrarPosiciones() {
    const lista = [...this.posiciones.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([equipo, puntos]) => `${equipo.nombre}: ${puntos} pts`);
    return lista.join("\n");
  }
}
