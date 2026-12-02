import axios from 'axios'
import { Transportista } from "@/domain/transportista";

const REST_SERVER_URL = 'http://localhost:9000'

export interface TransportistasPaginados{
    transportistas: Transportista[]
    hasMore: boolean
    total: number
}
export class TransportistaService {
  

getTransportistaPorId= async (id: number): Promise<Transportista> => {
    const respuesta= await axios.get(`${REST_SERVER_URL}/transportistas/${id}`)
    return Transportista.fromJson(respuesta.data)
}


getTransportistas= async(page: number, limit: number): Promise<TransportistasPaginados> =>{
    const respuesta= await axios.get(`${REST_SERVER_URL}/transportistas?page=${page}&limit=${limit}`)
    
    const cuerpo= respuesta.data

    return {
        transportistas: cuerpo.data.map((transportistaJson: any) =>
            Transportista.fromJson(transportistaJson),
    ),
    hasMore: cuerpo.hasMore,
    total: cuerpo.total,
    }
}

crearTransportista= async(
    nombre: string,
    telefono: string,
    cobertura: string[],
    activo: boolean,
) : Promise<Transportista> =>{
    
    const respuesta= await axios.post(`${REST_SERVER_URL}/transportistas`, {
        nombre,
        telefono,
        cobertura,
        activo,
    })    
    
    return Transportista.fromJson(respuesta.data)
}

borrarTransportista= async(id: number): Promise<void> =>{
    await axios.delete(`${REST_SERVER_URL}/transportistas/${id}`)
}

actualizarTransportista= async(
    id: number,
    nombre: string,
    telefono: string,
    cobertura: string[],
    activo: boolean,
): Promise<Transportista> =>{

   const respuesta= await axios.put(`${REST_SERVER_URL}/transportistas/${id}`, {
    nombre,
    telefono,
    cobertura,
    activo,
   })

    return Transportista.fromJson(respuesta.data)
}
}

export const transportistaService = new TransportistaService()