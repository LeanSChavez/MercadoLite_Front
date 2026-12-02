import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import { ChakraProvider, defaultSystem } from "@chakra-ui/react"
import { MemoryRouter } from "react-router-dom"
import { TablaPendientes } from "@/components/TablaPendientes"
import type { PedidoPendiente } from "@/domain/pedido"
import type { Transportista } from "@/domain/transportista"

const mockNavigate = vi.fn()
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom")
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

const renderComponente = (
  pedidos: PedidoPendiente[] = [],
  transportistas: Transportista[] = [],
  busqueda: string = ""
) => {
  return render(
    <ChakraProvider value={defaultSystem}>
      <MemoryRouter>
        <TablaPendientes
          pedidos={pedidos}
          transportistas={transportistas}
          busqueda={busqueda}
        />
      </MemoryRouter>
    </ChakraProvider>
  )
}

const pedidosMock: PedidoPendiente[] = [
  {
    nroSeguimiento: "91218",
    cliente: "Enzo Manuel",
    destino: "San Martín, Buenos Aires",
    producto: "Mate playadito",
  },
]

const transportistasMock: Transportista[] = [
  { nombre: "Andreani", telefono: "11223344", cobertura: "AMBA", activo: true },
  { nombre: "OCA", telefono: "55667788", cobertura: "Nacional", activo: true },
]

describe("TablaPendientes", () => {
  it("muestra el mensaje por defecto cuando no hay pedidos ni búsqueda", () => {
    renderComponente([], transportistasMock, "")

    expect(screen.getByText("No hay pedidos pendientes")).toBeInTheDocument()
    expect(
      screen.getByText("Todos los pedidos fueron asignados o aún no ingresaron compras")
    ).toBeInTheDocument()
  })

  it("muestra el mensaje de filtro cuando no hay resultados para la búsqueda", () => {
    renderComponente([], transportistasMock, "9999")

    expect(screen.getByText("No hay pedidos que coincidan con la búsqueda")).toBeInTheDocument()
  })

  it("renderiza los datos del pedido y deshabilita el botón Confirmar al inicio", () => {
    renderComponente(pedidosMock, transportistasMock, "")

    expect(screen.getByText("AR-91218")).toBeInTheDocument()
    expect(screen.getByText("Enzo Manuel")).toBeInTheDocument()
    expect(screen.getByText("Mate playadito")).toBeInTheDocument()

    const botonConfirmar = screen.getByRole("button", { name: /confirmar/i })
    expect(botonConfirmar).toBeDisabled()
  })

  it("habilita boton de Confirmar al elegir un transportista y navega enviando el state correcto", () => {
    renderComponente(pedidosMock, transportistasMock, "")

    const selectTransportista = screen.getByRole("combobox")
    const botonConfirmar = screen.getByRole("button", { name: /confirmar/i })

    fireEvent.change(selectTransportista, { target: { value: "Andreani" } })

    expect(botonConfirmar).toBeEnabled()

    fireEvent.click(botonConfirmar)

    expect(mockNavigate).toHaveBeenCalledWith("/nuevo-envio", {
      state: {
        pedido: pedidosMock[0],
        nombreTransportista: "Andreani",
      },
    })
  })
})