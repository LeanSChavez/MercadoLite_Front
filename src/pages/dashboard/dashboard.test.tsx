import { beforeEach, describe, expect, test, vi } from "vitest"
import "@testing-library/jest-dom/vitest"
import { render, screen, waitFor } from "@/tests/custom-render"
import { Menu } from "@/pages/dashboard/dashboard" 
import { dashboardService } from "@/services/dashboardService"
import { Envio } from "@/domain/envio"

const MOCK_KPIS ={
    pendienteEnvios: 5,
    enCamino : 8,
    entregadosHoy :2,
    demorados: 4,
}

const MOCK_DEMORADOS: Envio[] = [

    Object.assign(new Envio(), {

    id: 1,
    seguimiento: "100001",
    cliente: "Leandro Guggiolini",
    localidad: "La Pampa",
    diasDemora: 3,
    fechaEstimada: new Date("2026-11-21"),  
  }),
]
const MOCK_PROXIMOS: Envio[] = [

    Object.assign(new Envio(), {

    id: 2,
    seguimiento: "100002",
    cliente: "Manuel Chavez",
    localidad: "Cordoba",
    fechaEstimada: new Date("2026-11-25"),  
}),
]


describe("Dashboard",()=>{
    beforeEach (()=> {
        vi.restoreAllMocks()
    })
    test("rendereiza los 4 test y ambas listas correctamente", async() =>{
        vi.spyOn(dashboardService, "getKpis").mockResolvedValue(MOCK_KPIS)
        vi.spyOn(dashboardService, "getDemorados").mockResolvedValue(MOCK_DEMORADOS)
        vi.spyOn(dashboardService, "getProximos").mockResolvedValue(MOCK_PROXIMOS)


        render(<Menu/>)


        await waitFor(()=>{
            expect(screen.getByText("5")).toBeInTheDocument()
            expect(screen.getByText("8")).toBeInTheDocument()
            expect(screen.getByText("2")).toBeInTheDocument()
            expect(screen.getByText("4")).toBeInTheDocument()

            expect(screen.getByText("ARS-100001")).toBeInTheDocument()
            expect(screen.getByText(/Leandro Guggiolini/)).toBeInTheDocument()
            expect(screen.getByText(/La Pampa/)).toBeInTheDocument()


            expect(screen.getByText("ARS-100002")).toBeInTheDocument()
            expect(screen.getByText(/Manuel Chavez/)).toBeInTheDocument()
            expect(screen.getByText(/Cordoba/)).toBeInTheDocument()
            })
        }
    )
    test("muestra el estado vacío cuando no hay envíos demorados ni próximos", async () => {
    vi.spyOn(dashboardService, "getKpis").mockResolvedValue(MOCK_KPIS)
    vi.spyOn(dashboardService, "getDemorados").mockResolvedValue([])
    vi.spyOn(dashboardService, "getProximos").mockResolvedValue([])

    render(<Menu />)

        await waitFor(() => {
            const mensajesVacios = screen.getAllByText(
                "No hay Envios registrados en esta sección.",
            )
            expect(mensajesVacios).toHaveLength(2)
            })
        })

test("muestra el cartel de error si falla la conexión con el servidor", async () => {
    vi.spyOn(dashboardService, "getKpis").mockRejectedValue(new Error("Network Error"))
    vi.spyOn(dashboardService, "getDemorados").mockRejectedValue(new Error("Network Error"))
    vi.spyOn(dashboardService, "getProximos").mockRejectedValue(new Error("Network Error"))

    render(<Menu />)

  await waitFor(() => {
      expect(screen.getByText("Servidor fuera de servicio")).toBeInTheDocument()
      expect(
        screen.getByText("Disculpa por el error, pronto solucionaremos el problema."),
      ).toBeInTheDocument()
    })
    })
})
