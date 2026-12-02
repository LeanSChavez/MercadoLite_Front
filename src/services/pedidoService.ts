import axios from "axios"

const BASE_URL = "http://localhost:9000"

export class PedidoService {
  
  async getPedidos(buscar: string = "", page: number = 0, size: number = 5) {
    const res = await axios.get(`${BASE_URL}/pedidos`, {
      params: { 
        buscar,
        page,
        size
      }
    })
    return res.data
  }


  async getTransportistas() {
    const res = await axios.get(`${BASE_URL}/transportistas/activos`, {
      params: {page:1, limit:0}
    })
    
    if (Array.isArray(res.data)) {
      return res.data
    }
    return res.data?.data || []
  }
}

export const pedidoService = new PedidoService()