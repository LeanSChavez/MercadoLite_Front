
// biome-ignore assist/source/organizeImports: <explanation>
import axios from "axios"
import { envioPageFromJSON, type EnvioPageDTO } from "@/dtos/envioPageDTO";
import { Envio } from "@/domain/envio";
import type { EnvioDetalleDTO, PedidoParaEnvioDTO } from "@/dtos/envioFormDTO"
import type { PageDTO } from "@/dtos/PageDto";



export class EnvioService {
  private readonly baseUrl = "http://localhost:9000";

  getEnvios = async (
    busqueda: string = "", 
    page: number = 0, 
    size: number = 5,
    estado: string = ""
  ): Promise<PageDTO<Envio>> => {
    const response = await axios.get<PageDTO<EnvioPageDTO>>(`${this.baseUrl}/envioPage`, {
      params: { 
        busqueda,
        page,
        size,
        ...(estado ? { estado } : {})
      }
    })

    return {
      ...response.data,
      content: response.data.content.map(envioPageFromJSON)
    }
  }


  entregarEnvio = async (id: number): Promise<Envio> => {
      const response = await axios.patch<EnvioPageDTO>(
        `${this.baseUrl}/envioPage/${id}/entregar`
      )
      return envioPageFromJSON(response.data)
  }

  getEnvioPorId = async (id: number): Promise<Envio> => {
    const response = await axios.get<EnvioDetalleDTO>(
      `${this.baseUrl}/envios/${id}`,
    )

    return Envio.fromJson(response.data)
  }

  getPedidoParaEnvio = async (
    seguimiento: string,
  ): Promise<Envio> => {
    const response = await axios.get<PedidoParaEnvioDTO>(
      `${this.baseUrl}/envios/pedido/${encodeURIComponent(seguimiento)}`,
    )

    return Envio.fromJson(response.data)
  }

  crearEnvio = async (envio: Envio): Promise<Envio> => {
    const response = await axios.post<EnvioDetalleDTO>(
      `${this.baseUrl}/envios`,
      envio.toDTO(),
    )

    return Envio.fromJson(response.data)
  }

  actualizarEnvio = async (
    id: number,
    envio: Envio,
  ): Promise<Envio> => {
    const response = await axios.put<EnvioDetalleDTO>(
      `${this.baseUrl}/envios/${id}`,
      envio.toDTO(),
    )

    return Envio.fromJson(response.data)
  }
}

export const envioService = new EnvioService()
