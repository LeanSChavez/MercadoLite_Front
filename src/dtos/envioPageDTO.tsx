import type {EstadoEnvio } from "@/domain/envio"
import { Envio } from "@/domain/envio"
import { Transportista } from "@/domain/transportista"

export interface EnvioPageDTO {
  id: number
  seguimiento: string
  cliente: string
  localidad: string
  estado: string
  nombreTransportista: string
  fechaEstimada: string
}



export const envioPageFromJSON = (json: EnvioPageDTO): Envio => {
  const envio = new Envio()

  envio.id = json.id
  envio.seguimiento = json.seguimiento
  envio.cliente = json.cliente
  envio.localidad = json.localidad
  envio.estadoEnvio = json.estado as EstadoEnvio
  envio.transportista = new Transportista(json.nombreTransportista, "", [], true)
  envio.fechaEstimada = new Date(json.fechaEstimada)

  return envio
}


