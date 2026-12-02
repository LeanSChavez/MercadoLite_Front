import { beforeEach, describe, expect, test, vi } from "vitest"
import "@testing-library/jest-dom/vitest"
import { fireEvent, render, screen, waitFor } from "@/tests/custom-render"
import { Route, Routes, useNavigate } from "react-router-dom"
import { NuevoEnvioPage } from "./nuevoEnvio"
import { Envio } from "@/domain/envio"
import { pedidoService } from "@/services/pedidoService"
import { envioService } from "@/services/envioService"
import { Transportista } from "@/domain/transportista"
import type { EnvioDetalleDTO, PedidoParaEnvioDTO } from "@/dtos/envioFormDTO"

const pedidoPendiente = {
  nroSeguimiento: "AR-100001",
  cliente: "Ana Pérez",
  destino: "San Martín",
  producto: "Libro",
}

const pedidoParaEnvio: PedidoParaEnvioDTO = {
  seguimiento: "AR-100001",
  cliente: "Ana Pérez",
  direccion: "Calle 123",
  localidad: "San Martín",
  producto: "Libro",
}

const detalle: EnvioDetalleDTO = {
  id: 1,
  seguimiento: "AR-100001",
  cliente: "Ana Pérez",
  direccion: "Calle 123",
  localidad: "San Martín",
  producto: "Libro",
  nombreTransportista: "Andreani",
  fechaEstimada: "2099-12-01",
  estado: "EN_CAMINO",
}

function Inicio() {
  const navigate = useNavigate()

  return (
    <>
      <button
        type="button"
        onClick={() =>
          navigate("/nuevo-envio", {
            state: {
              pedido: pedidoPendiente,
              nombreTransportista: "Andreani",
            },
          })
        }
      >
        Confirmar pedido
      </button>

      <button
        type="button"
        onClick={() => navigate("/nuevo-envio")}
      >
        Sin pedido
      </button>

      <button
        type="button"
        onClick={() => navigate("/envios/1?modo=editar")}
      >
        Editar
      </button>

      <button
        type="button"
        onClick={() => navigate("/envios/1?modo=ver")}
      >
        Ver
      </button>
    </>
  )
}

const renderPagina = () =>
  render(
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/nuevo-envio" element={<NuevoEnvioPage />} />
      <Route path="/envios/:id" element={<NuevoEnvioPage />} />
      <Route path="/envios" element={<div>Lista de envíos</div>} />
      <Route path="/pendientes" element={<div>Lista de pendientes</div>} />
    </Routes>,
  )

describe("NuevoEnvioPage", () => {
  beforeEach(() => {
    vi.restoreAllMocks()

    vi.spyOn(pedidoService, "getTransportistas").mockResolvedValue([
      new Transportista("Andreani", "", [], true),
    ])

    vi.spyOn(envioService, "getPedidoParaEnvio").mockResolvedValue(
      Envio.fromJson(pedidoParaEnvio),
    )
  })

  test("carga los datos del pedido y deja editable solo la fecha", async () => {
    renderPagina()

    fireEvent.click(screen.getByRole("button", { name: "Confirmar pedido" }))

    await waitFor(() => {
      expect(screen.getByLabelText("Cliente")).toHaveValue("Ana Pérez")
    })

    expect(envioService.getPedidoParaEnvio).toHaveBeenCalledWith("AR-100001")
    expect(screen.getByLabelText("Nº de seguimiento")).toHaveValue("AR-100001")
    expect(screen.getByLabelText("Dirección")).toHaveValue("Calle 123")
    expect(screen.getByLabelText("Localidad")).toHaveValue("San Martín")
    expect(screen.getByLabelText("Producto")).toHaveValue("Libro")
    expect(screen.getByLabelText("Transportista")).toHaveValue("Andreani")

    const camposBloqueados = [
      "Nº de seguimiento",
      "Cliente",
      "Dirección",
      "Localidad",
      "Producto",
      "Transportista",
    ]

    camposBloqueados.forEach((campo) => {
      expect(screen.getByLabelText(campo)).toBeDisabled()
    })

    expect(
      screen.getByLabelText("Fecha estimada de entrega"),
    ).toBeEnabled()
  })

  test("no crea el envío si falta la fecha", async () => {
    const crear = vi.spyOn(envioService, "crearEnvio")

    renderPagina()

    fireEvent.click(
      screen.getByRole("button", { name: "Confirmar pedido" }),
    )

    await waitFor(() => {
      expect(screen.getByLabelText("Cliente")).toHaveValue("Ana Pérez")
    })

    // El formulario empieza con la fecha de hoy, por eso la borramos.
    fireEvent.change(screen.getByLabelText("Fecha estimada de entrega"), {
      target: { value: "" },
    })

    fireEvent.click(screen.getByRole("button", { name: "Crear envío" }))

    expect(
      screen.getByText("La fecha estimada es obligatoria."),
    ).toBeInTheDocument()

    expect(crear).not.toHaveBeenCalled()
  })

  test("crea el envío con los datos del pedido y la fecha elegida", async () => {
    const crear = vi
      .spyOn(envioService, "crearEnvio")
      .mockResolvedValue(Envio.fromJson(detalle))

    renderPagina()

    fireEvent.click(screen.getByRole("button", { name: "Confirmar pedido" }))

    await waitFor(() => {
      expect(screen.getByLabelText("Cliente")).toHaveValue("Ana Pérez")
    })

    fireEvent.change(screen.getByLabelText("Fecha estimada de entrega"), {
      target: { value: "2099-12-01" },
    })

    fireEvent.click(screen.getByRole("button", { name: "Crear envío" }))

    await waitFor(() => {
      expect(crear).toHaveBeenCalledWith(expect.objectContaining({
        seguimiento: "AR-100001",
        cliente: "Ana Pérez",
        direccion: "Calle 123",
        localidad: "San Martín",
        pedido: expect.objectContaining({ producto: "Libro" }),
        transportista: expect.objectContaining({ nombre: "Andreani" }),
      }))
    })

    expect(await screen.findByText("Lista de envíos")).toBeInTheDocument()
  })

  test("al editar bloquea seguimiento y cliente y permite guardar los demás campos", async () => {
    vi.spyOn(envioService, "getEnvioPorId").mockResolvedValue(Envio.fromJson(detalle))

    const actualizar = vi
      .spyOn(envioService, "actualizarEnvio")
      .mockResolvedValue(Envio.fromJson(detalle))

    renderPagina()

    fireEvent.click(screen.getByRole("button", { name: "Editar" }))

    await waitFor(() => {
      expect(screen.getByLabelText("Cliente")).toHaveValue("Ana Pérez")
    })

    expect(screen.getByLabelText("Nº de seguimiento")).toBeDisabled()
    expect(screen.getByLabelText("Cliente")).toBeDisabled()

    fireEvent.change(screen.getByLabelText("Dirección"), {
      target: { value: "Calle 456" },
    })

    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }))

    await waitFor(() => {
      expect(actualizar).toHaveBeenCalledWith(1, expect.objectContaining({
        seguimiento: "AR-100001",
        cliente: "Ana Pérez",
        direccion: "Calle 456",
        localidad: "San Martín",
        pedido: expect.objectContaining({ producto: "Libro" }),
        transportista: expect.objectContaining({ nombre: "Andreani" }),
      }))
    })
  })

  test("al ver muestra los datos bloqueados y no permite guardar", async () => {
    vi.spyOn(envioService, "getEnvioPorId").mockResolvedValue(Envio.fromJson(detalle))

    renderPagina()

    fireEvent.click(screen.getByRole("button", { name: "Ver" }))

    await waitFor(() => {
      expect(screen.getByLabelText("Cliente")).toHaveValue("Ana Pérez")
    })

    const camposBloqueados = [
      "Nº de seguimiento",
      "Cliente",
      "Dirección",
      "Localidad",
      "Producto",
      "Transportista",
      "Fecha estimada de entrega",
    ]

    camposBloqueados.forEach((campo) => {
      expect(screen.getByLabelText(campo)).toBeDisabled()
    })

    expect(
      screen.queryByRole("button", { name: /guardar cambios/i }),
    ).not.toBeInTheDocument()
  })

  test("sin pedido indica que debe seleccionarse desde pendientes", async () => {
    renderPagina()

    fireEvent.click(screen.getByRole("button", { name: "Sin pedido" }))

    expect((await screen.findAllByText("No se pudieron cargar los datos del envío.")).length).toBeGreaterThan(0)
  })

  test("muestra un error si falla la carga del pedido", async () => {
    vi.spyOn(envioService, "getPedidoParaEnvio").mockRejectedValue(
      new Error("Error"),
    )

    renderPagina()

    fireEvent.click(screen.getByRole("button", { name: "Confirmar pedido" }))

    expect((await screen.findAllByText("No se pudieron cargar los datos del envío.")).length).toBeGreaterThan(0)
  })

  test("muestra un error si falla la creación", async () => {
    vi.spyOn(envioService, "crearEnvio").mockRejectedValue(new Error("Error"))

    renderPagina()

    fireEvent.click(screen.getByRole("button", { name: "Confirmar pedido" }))

    await waitFor(() => {
      expect(screen.getByLabelText("Cliente")).toHaveValue("Ana Pérez")
    })

    fireEvent.change(screen.getByLabelText("Fecha estimada de entrega"), {
      target: { value: "2099-12-01" },
    })

    fireEvent.click(screen.getByRole("button", { name: "Crear envío" }))

    expect(
      await screen.findByText(
        "No se pudo guardar el envío. Intentá nuevamente.",
      ),
    ).toBeInTheDocument()
  })

  test("un envío entregado se muestra sin permitir editar aunque se abra la ruta de edición", async () => {
    vi.spyOn(envioService, "getEnvioPorId").mockResolvedValue(
      Envio.fromJson({ ...detalle, estado: "ENTREGADO" }),
    )
    renderPagina()
    fireEvent.click(screen.getByRole("button", { name: "Editar" }))
    await waitFor(() => expect(screen.getByLabelText("Dirección")).toBeDisabled())
    expect(screen.queryByRole("button", { name: "Guardar cambios" })).not.toBeInTheDocument()
  })
})