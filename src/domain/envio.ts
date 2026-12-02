import { Transportista } from "./transportista";
import { PedidoPendiente } from "./pedido";
import type { CrearEnvioDTO, EnvioDetalleDTO, PedidoParaEnvioDTO } from "@/dtos/envioFormDTO";

export enum EstadoEnvio {
  EN_CAMINO = "EN_CAMINO",
  DEMORADO = "DEMORADO",
  ENTREGADO = "ENTREGADO"
}


export class Envio {

  public fechaEntrega?: Date
  constructor(
    public id = 0,
    public seguimiento = "",
    public cliente = "",
    public direccion = "",
    public localidad = "",
    public pedido = new PedidoPendiente(),
    public estadoEnvio: EstadoEnvio = EstadoEnvio.EN_CAMINO,
    public transportista = new Transportista("","",[],false),
    public fechaEstimada: Date = new Date(),
    public diasDemora = 0
  ) {
  }

  static fromJson(json: EnvioDetalleDTO | PedidoParaEnvioDTO): Envio {
    const envio = new Envio()
    envio.seguimiento = json.seguimiento
    envio.cliente = json.cliente
    envio.direccion = json.direccion
    envio.localidad = json.localidad
    envio.pedido.producto = json.producto
    if ("id" in json) {
      envio.id = json.id
      envio.estadoEnvio = json.estado as EstadoEnvio
      envio.transportista = new Transportista(json.nombreTransportista, "", [], true)
      envio.fechaEstimada = Envio.fechaDesdeTexto(json.fechaEstimada ?? "")
    }
    return envio
  }

  static fechaDesdeTexto(texto: string): Date {
    return texto ? new Date(`${texto}T00:00:00`) : new Date(NaN)
  }

  get fechaEstimadaTexto(): string {
    if (Number.isNaN(this.fechaEstimada.getTime())) return ""
    const anio = this.fechaEstimada.getFullYear()
    const mes = String(this.fechaEstimada.getMonth() + 1).padStart(2, "0")
    const dia = String(this.fechaEstimada.getDate()).padStart(2, "0")
    return `${anio}-${mes}-${dia}`
  }

  copiar(): Envio {
    const copia = Object.assign(new Envio(), this)
    copia.pedido = Object.assign(new PedidoPendiente(), this.pedido)
    return copia
  }

  validar(esNuevo: boolean): string[] {
    const errores: string[] = []
    const campos = [
      [this.seguimiento, "El número de seguimiento es obligatorio."],
      [this.cliente, "El cliente es obligatorio."],
      [this.direccion, "La dirección es obligatoria."],
      [this.localidad, "La localidad es obligatoria."],
      [this.pedido.producto, "El producto es obligatorio."],
      [this.transportista.nombre, "Seleccioná un transportista."],
    ]
    campos.forEach(([valor, mensaje]) => { if (!valor.trim()) errores.push(mensaje) })
    if (this.seguimiento.trim() && !/^[A-Za-z0-9-]+$/.test(this.seguimiento.trim()))
      errores.push("Usá únicamente letras, números y guiones en el seguimiento.")
    if (!this.fechaEstimadaTexto) errores.push("La fecha estimada es obligatoria.")
    else if (esNuevo) {
      const hoy = new Date()
      hoy.setHours(0, 0, 0, 0)
      if (this.fechaEstimada < hoy) errores.push("La fecha no puede ser anterior a hoy.")
    }
    return errores
  }

  toDTO(): CrearEnvioDTO {
    return { seguimiento: this.seguimiento, cliente: this.cliente, direccion: this.direccion,
      localidad: this.localidad, producto: this.pedido.producto,
      nombreTransportista: this.transportista.nombre, fechaEstimada: this.fechaEstimadaTexto || null }
  }
}