export default class ReglasDePuntaje {
  constructor(
    puntosVictoria = 3,
    puntosEmpate = 1,
    puntosDerrota = 0,
    torneo = null
  ) {
    this.puntosVictoria = puntosVictoria;
    this.puntosEmpate = puntosEmpate;
    this.puntosDerrota = puntosDerrota;
    this.torneo = torneo; // Para actualizar posiciones
  }

  calcularPuntos(equipoLocal, equipoVisitante, resultado) {
    if (resultado.local > resultado.visitante) {
      this.torneo.posiciones.set(
        equipoLocal,
        this.torneo.posiciones.get(equipoLocal) + this.puntosVictoria
      );
      this.torneo.posiciones.set(
        equipoVisitante,
        this.torneo.posiciones.get(equipoVisitante) + this.puntosDerrota
      );
    } else if (resultado.local < resultado.visitante) {
      this.torneo.posiciones.set(
        equipoLocal,
        this.torneo.posiciones.get(equipoLocal) + this.puntosDerrota
      );
      this.torneo.posiciones.set(
        equipoVisitante,
        this.torneo.posiciones.get(equipoVisitante) + this.puntosVictoria
      );
    } else {
      this.torneo.posiciones.set(
        equipoLocal,
        this.torneo.posiciones.get(equipoLocal) + this.puntosEmpate
      );
      this.torneo.posiciones.set(
        equipoVisitante,
        this.torneo.posiciones.get(equipoVisitante) + this.puntosEmpate
      );
    }
  }
}
