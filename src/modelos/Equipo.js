export default class Equipo {
  constructor(nombre, entrenador, localidad) {
    this.nombre = nombre;
    this.entrenador = entrenador;
    this.localidad = localidad;
    this.jugadores = [];
  }

  agregarJugador(jugador) {
    this.jugadores.push(jugador);
  }

  mostrarInfo() {
    return `${this.nombre} (${this.localidad})`;
  }
}
