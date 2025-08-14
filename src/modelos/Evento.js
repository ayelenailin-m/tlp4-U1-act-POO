export default class Evento {
  constructor(nombre, fechaInicio, fechaFin, lugar) {
    this.nombre = nombre;
    this.fechaInicio = fechaInicio;
    this.fechaFin = fechaFin;
    this.lugar = lugar;
    this.equipos = [];
    this.estado = "Pendiente";
  }

  iniciar() {
    this.estado = "En curso";
    console.log("Evento iniciado");
  }

  finalizar() {
    this.estado = "Finalizado";
    console.log("Evento finalizado");
  }

  mostrarInfo() {
    return `Evento: ${this.nombre}, Fecha Inicio: ${this.fechaInicio}, Fecha Fin: ${this.fechaFin}, Lugar: ${this.lugar}, Estado: ${this.estado}`;
  }
}
