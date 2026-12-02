import { useState } from "react"
import { Box, Button, Flex, Heading, Input, Text } from "@chakra-ui/react";
import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom"
import { Envio, EstadoEnvio } from "@/domain/envio"
import type { PedidoPendiente } from "@/domain/pedido"
import { Transportista } from "@/domain/transportista"
import { Toast } from "@/components/toast"
import { useOnInit } from "@/hooks/common"
import { showToast, useToast } from "@/hooks/useToast"
import { envioService } from "@/services/envioService"
import { pedidoService } from "@/services/pedidoService"


type DatosIniciales = { pedido?: PedidoPendiente; nombreTransportista?: string }
type Campo = "seguimiento" | "cliente" | "direccion" | "localidad" | "producto"

const CAMPOS: { clave: Campo; etiqueta: string }[] = [
  { clave: "seguimiento", etiqueta: "Nº de seguimiento" },
  { clave: "cliente", etiqueta: "Cliente" },
  { clave: "direccion", etiqueta: "Dirección" },
  { clave: "localidad", etiqueta: "Localidad" },
  { clave: "producto", etiqueta: "Producto" },
]

export const NuevoEnvioPage = () => {
    const navigate = useNavigate()
    const location = useLocation()    
    const { id } = useParams()
    const [searchParams] = useSearchParams()
    const { toast } = useToast()
    const datos = location.state as DatosIniciales | null
    const editando = Boolean(id)
    const [envio, setEnvio] = useState<Envio>(new Envio())
    const [transportistas, setTransportistas] = useState<Transportista[]>([])
    const [cargando, setCargando] = useState(true)
    const [errorCarga, setErrorCarga] = useState(false)
    const modoVer = searchParams.get("modo") === "ver"
    const entregado = editando && envio.estadoEnvio === EstadoEnvio.ENTREGADO
    const soloLectura = modoVer || entregado

    useOnInit(() => {
        const cargarDatos = async () => {
        try {
            const cargarEnvio = async (): Promise<Envio> => {
            if (id) return envioService.getEnvioPorId(Number(id))
            const seguimiento = datos?.pedido?.nroSeguimiento
            const transportista = datos?.nombreTransportista
            if (!seguimiento || !transportista) throw new Error("Faltan datos del pedido")
            const nuevo = await envioService.getPedidoParaEnvio(seguimiento)
            nuevo.transportista = new Transportista(transportista, "", [], true)
            return nuevo
            }
            const [cargado, activos] = await Promise.all([cargarEnvio(), pedidoService.getTransportistas()])
            setEnvio(cargado)
            setTransportistas(activos.map((item: Parameters<typeof Transportista.fromJson>[0]) => Transportista.fromJson(item)))
        } catch {
            setErrorCarga(true)
            showToast("No se pudieron cargar los datos del envío.", "error")
        } finally { setCargando(false) }
        }
        void cargarDatos()
    })

    const actualizarCampo = (campo: Campo, valor: string) => {
        setEnvio((actual) => {
        const copia = actual.copiar()
        if (campo === "producto") copia.pedido.producto = valor
        else copia[campo] = valor
        return copia
        })
    }
    const guardar = async () => {
        if (cargando || soloLectura) return
        const errores = envio.validar(!editando)
        if (errores.length) { showToast(errores[0], "error"); return }
        setCargando(true)
        try {
        if (id) await envioService.actualizarEnvio(Number(id), envio)
        else await envioService.crearEnvio(envio)
        showToast(editando ? "El envío se actualizó correctamente." : "El envío se creó correctamente.", "success")
        navigate("/envios")
        } catch { showToast("No se pudo guardar el envío. Intentá nuevamente.", "error") }
        finally { setCargando(false) }
    }

    if (cargando) return <Box p={8}><Toast toast={toast} /><Text>Cargando envío...</Text></Box>
    if (errorCarga) return <Box p={8}><Toast toast={toast} /><Text mb={4}>No se pudieron cargar los datos del envío.</Text>
        <Button onClick={() => navigate(editando ? "/envios" : "/pendientes")}>Volver</Button></Box>

    const existeTransportista = transportistas.some((t) => t.nombre === envio.transportista.nombre)

    return (
        <Box p={8} mx="auto" color="gray.900">
            <Toast toast={toast} />
            <Button variant="ghost" size="sm" mb={3} onClick={() => navigate(editando ? "/envios" : "/pendientes")}>
                {editando ? "Volver a envíos" : "Volver a pendientes"}
            </Button>
            <Heading 
                size="2xl" fontWeight="bold" mb={5}>{soloLectura ? "Ver envío" : editando ? "Editar envío" : "Nuevo envío"}
            </Heading>
                {entregado && !modoVer && 
                    <Text color="orange.600" mb={4}>Este envío ya fue entregado y no se puede editar.</Text>}
        <Box bg="white" borderRadius="xl" border="2px solid" borderColor="gray.200" p={5} maxW="700px">
            {CAMPOS.map(({ clave, etiqueta }) => (
            <Box mb={5} key={clave}>
                <Text fontSize="sm" fontWeight="600" color="gray.600" mb={2}>{etiqueta}</Text>
                <Input aria-label={etiqueta} value={clave === "producto" ? envio.pedido.producto : envio[clave]}
                    disabled={soloLectura || !editando || clave === "seguimiento" || clave === "cliente"}
                    onChange={(e) => actualizarCampo(clave, e.target.value)} />
            </Box>
            ))}

            <Box mb={5}>
                <Text fontSize="sm" fontWeight="600" color="gray.600" mb={2}>Transportista</Text>
                <select aria-label="Transportista" value={envio.transportista.nombre} disabled={soloLectura || !editando}
                    onChange={(e) => { const nombre = e.target.value; setEnvio((actual) => 
                        { const copia = actual.copiar(); copia.transportista = transportistas.find((t) => 
                            t.nombre === nombre) ?? new Transportista("", "", [], false); return copia }) }}
                    style={{ width: "100%", height: "40px", border: "1px solid #CBD5E0", borderRadius: "6px", padding: "0 12px", 
                    backgroundColor: soloLectura || !editando ? "#EDF2F7" : "white", color: "#1A202C" }}>
                    <option value="">Seleccioná un transportista</option>
                        {envio.transportista.nombre && !existeTransportista && <option value={envio.transportista.nombre}>{envio.transportista.nombre}</option>}
                        {transportistas.map((t) => <option key={t.nombre} value={t.nombre}>{t.nombre}</option>)}
                </select>
                {transportistas.length === 0 && <Text color="gray.500" fontSize="sm" mt={1}>No hay transportistas activos disponibles.</Text>}
            </Box>

            {editando && 
            <Box mb={5}><Text fontSize="sm" fontWeight="600" mb={2}>Estado actual</Text>
                <Input value={envio.estadoEnvio.replaceAll("_", " ")} disabled />
            </Box>}

            <Box mb={5}>
                <Text fontSize="sm" fontWeight="600" color="gray.600" mb={2}>Fecha estimada de entrega</Text>
                <Input aria-label="Fecha estimada de entrega" type="date" value={envio.fechaEstimadaTexto} disabled={soloLectura}
                    min={!editando ? new Date().toLocaleDateString("en-CA") : undefined}
                    onChange={(e) => { const fecha = e.target.value; setEnvio((actual) => 
                    { const copia = actual.copiar(); copia.fechaEstimada = Envio.fechaDesdeTexto(fecha); return copia }) }} />
            </Box>
            <Box borderTop="1px solid" borderColor="gray.200" pt={4}>
                <Flex justify="flex-end" gap={2}>
                    <Button variant="outline" bg="white" color="gray.600" onClick={() => 
                        navigate(editando ? "/envios" : "/pendientes")}>{soloLectura ? "Volver" : "Cancelar"}
                    </Button>
                    {!soloLectura && 
                    <Button bg="blue.500" color="white" _hover={{ bg: "blue.600" }} onClick=
                        {guardar}>{editando ? "Guardar cambios" : "Crear envío"}
                    </Button>}
                </Flex>
            </Box>
        </Box>
        </Box>
    )
}