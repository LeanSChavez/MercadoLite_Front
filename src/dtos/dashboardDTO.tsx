import { Envio } from "@/domain/envio"

export interface KPIDashboard {
     pendienteEnvios: number
     enCamino: number
     entregadosHoy: number
     demorados: number
}

export interface ListasDashboard {
     id: number
     seguimiento: string
     cliente: string
     localidad: string
     diasDemora?: number 
     fechaEstimada?: Date

}

export const ListasFromJSON = (json: ListasDashboard): Envio => {
    const envio = new Envio()
    envio.id = json.id
    envio.seguimiento = json.seguimiento
    envio.cliente = json.cliente
    envio.localidad = json.localidad
    envio.diasDemora = json.diasDemora ?? 0
    envio.fechaEstimada = json.fechaEstimada ? new Date(json.fechaEstimada) : new Date()
    return envio
}
