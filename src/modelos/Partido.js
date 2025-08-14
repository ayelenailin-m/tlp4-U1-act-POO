export default class Partido {
  constructor(equipoLocal, equipoVisitante, reglasPuntuacion) {
    this.equipoLocal = equipoLocal;
    this.equipoVisitante = equipoVisitante;
    this.resultado = null;
    this.duracion = null;
    this.reglasPuntuacion = reglasPuntuacion;
  }

  agregarResultado(golesLocal, golesVisitante) {
    this.resultado = { local: golesLocal, visitante: golesVisitante };
  }

  aplicarReglasPuntuacion() {
    if (!this.resultado) return;
    this.reglasPuntuacion.calcularPuntos(
      this.equipoLocal,
      this.equipoVisitante,
      this.resultado
    );
  }

  mostrarResultado() {
    if (!this.resultado) return "Sin jugar";
    return `Resultado: ${this.equipoLocal.nombre} ${this.resultado.local} - ${this.resultado.visitante} ${this.equipoVisitante.nombre}`;
  }
}
