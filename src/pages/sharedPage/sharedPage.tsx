// biome-ignore assist/source/organizeImports: <explanation>
import { Box, Flex, Heading, Input, EmptyState, VStack, Button, Text } from "@chakra-ui/react"
import { LuTriangleAlert } from "react-icons/lu"
import { useState, useEffect } from "react"
import { useOnInit } from "@/hooks/common"
import { useDelay } from "@/hooks/delayBusqueda"
import { envioService } from "@/services/envioService"
import { pedidoService } from "@/services/pedidoService"
import { TablaEnvios } from "@/components/tablaEnvios"
import { TablaPendientes } from "@/components/TablaPendientes"
import { BotonFiltro } from "@/components/botonFiltro"
import type { Envio } from "@/domain/envio"
import type { PedidoPendiente } from "@/domain/pedido"
import type { Transportista } from "@/domain/transportista"
import type { PageDTO } from "@/dtos/PageDto"
import { showToast, useToast } from "@/hooks/useToast"
import { Toast } from "@/components/toast"


interface SharedPageProps<U extends Envio | PedidoPendiente> {
  esEnvios: boolean
  busquedaInicial: (filtro?: string, page?: number, size?: number, estado?: string) => Promise<PageDTO<U>>
  metodoBusqueda: (filtro: string, page?: number, size?: number, estado?: string) => Promise<PageDTO<U>>}



export function SharedPage<U extends Envio | PedidoPendiente>({
  esEnvios,
  busquedaInicial,
  metodoBusqueda,
}: SharedPageProps<U>) {
  const [datos, setDatos] = useState<U[]>([])
  const [transportistas, setTransportistas] = useState<Transportista[]>([])
  const [hayError, setHayError] = useState(false)

  const [page, setPage] = useState<number>(0)
  const [totalPages, setTotalPages] = useState<number>(1)

  const [busqueda, setBusqueda] = useState("")
  const busquedaDelay = useDelay(busqueda, 300)

  const [estadoFiltro, setEstadoFiltro] = useState("")

  const {toast} = useToast()

  const cargaInicial = async () => {
    try {
      setHayError(false)
      const res = await busquedaInicial("", page)
      setDatos(res.content)
      setTotalPages(res.totalPages)
      if (!esEnvios) {
        const trans = await pedidoService.getTransportistas()
        setTransportistas(trans)
      }
    } catch (e) {
      console.error("Error en carga inicial: ", e)
      setHayError(true)
    }
  }

  useOnInit(cargaInicial)

  useEffect(() => {
    const buscar = async () => {
      try {
        setHayError(false)
        const res = await metodoBusqueda(busquedaDelay, page,5, estadoFiltro)
        setDatos(res.content) 
        setTotalPages(res.totalPages)
      } catch (error) {
        console.error("Error al buscar: ", error)
        setHayError(true)
      }
    }
    buscar()
  }, [busquedaDelay, page,estadoFiltro, metodoBusqueda]) 

  const handlerEntregar = async (id: number) => {
    try {
      await envioService.entregarEnvio(id)
      const res = await metodoBusqueda(busquedaDelay, page,5, estadoFiltro)

      setDatos(res.content) 
      setTotalPages(res.totalPages)
      showToast("El envio se entrego con exito", 'success', 1500)
    } catch (error) {
      console.error("Error al entregar: ", error)
      showToast("Hubo un error al entregar el envio, vuelva a intentarlo", 'error', 1500)

    }
  }

  return (
    <Box p={8} mx="auto" color="gray.900">
      <Toast toast={toast}></Toast>
      <Flex justify="space-between" align="center">
        <Heading size="2xl" fontWeight="bold">
          {esEnvios ? "Envíos" : "Pendientes"}
        </Heading>
        <Input 
          data-testid="input-busqueda"
          placeholder="Buscar por nº o cliente" 
          value={busqueda}
          w="300px" 
          bg="white" 
          borderRadius="lg" 
          borderColor="gray.200"
          onChange={(e) => {
            setBusqueda(e.target.value)
            setPage(0)
          }}
        />
      </Flex>
      
      <Flex mt="30px" mb="30px" align="center">
        {esEnvios ? (
          <BotonFiltro 
          estadoSeleccionado={estadoFiltro}
          onSeleccionarEstado={(nuevoEstado) => {
          setEstadoFiltro(nuevoEstado)
          setPage(0)
    }}
  />
        ) : (
          <Text color="gray.500" fontSize="sm" maxW="65vw">
            Envíos con los datos del cliente cargados. Asigna un transportista y confirma para pasarlos a envíos.
          </Text>
        )}
      </Flex>

      <Box mt={6}>
        {hayError ? (
          <Box bg="white" borderRadius="xl" border="2px solid" borderColor="gray.200" overflow="hidden" p={6}>
            <EmptyState.Root py={8}>
              <EmptyState.Content>
                <EmptyState.Indicator color="red.500">
                  <LuTriangleAlert size={32} />
                </EmptyState.Indicator>
                <VStack textAlign="center">
                  <EmptyState.Title>Error al conectar con el servidor</EmptyState.Title>
                  <EmptyState.Description>
                    No se pudieron cargar los datos, contacte al Administrador del sistema.
                  </EmptyState.Description>
                </VStack>
                <Button variant="outline" colorPalette="blue" borderRadius="lg" mt={2} onClick={cargaInicial}>
                  Reintentar conexión
                </Button>
              </EmptyState.Content>
            </EmptyState.Root>
          </Box>
        ) : esEnvios ? (
          <TablaEnvios envios={datos as Envio[]} onEntregar={handlerEntregar} />
        ) : (
          <TablaPendientes 
            pedidos={datos as PedidoPendiente[]} 
            transportistas={transportistas} 
            busqueda="" 
          />
        )}
      </Box>

      {!hayError && (
        <Flex justify="center" align="center" gap={4} mt={8}>
          <Button
            size="sm"
            variant="outline"
            disabled={page === 0}
            onClick={() => setPage((prev) => prev - 1)}
          >
            Anterior
          </Button>

          <Text fontSize="sm" fontWeight="medium" color="gray.600">
            Página {page + 1} de {totalPages}
          </Text>

          <Button
            size="sm"
            variant="outline"
            disabled={page >= totalPages - 1}
            onClick={() => setPage((prev) => prev + 1)}
          >
            Siguiente
          </Button>
        </Flex>
      )}
    </Box>
  )
}