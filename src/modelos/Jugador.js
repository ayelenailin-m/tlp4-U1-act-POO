export default class Jugador {
  constructor(nombre, apellido) {
    this.nombre = nombre;
    this.apellido = apellido;
  }

  mostrarInfo() {
    return `${this.nombre} ${this.apellido}`;
  }
}
