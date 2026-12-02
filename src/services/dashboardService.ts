import axios from "axios"
import { ListasFromJSON } from '@/dtos/dashboardDTO'
import { Envio } from "@/domain/envio"
import type{ListasDashboard,KPIDashboard } from "@/dtos/dashboardDTO"
const BASE_URL = "http://localhost:9000"

export class DashService{

 getDemorados = async() :Promise <Envio[]> => {
    const response = await axios.get<ListasDashboard[]>(`${BASE_URL}/dashboard/demorados`)
    return response.data.map(ListasFromJSON)
}

 getProximos = async(): Promise <Envio[]> => {
    const response = await axios.get<ListasDashboard[]>(`${BASE_URL}/dashboard/proximos`)
    return response.data.map(ListasFromJSON)

}

 getKpis = async(): Promise <KPIDashboard> => {
    const response = await axios.get<KPIDashboard>(`${BASE_URL}/dashboard/kpis`)
    return response.data

}
}
export const dashboardService = new DashService()