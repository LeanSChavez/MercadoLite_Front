import { Table, EmptyState, VStack, Button, Box } from "@chakra-ui/react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { LuClock } from "react-icons/lu"
import type { PedidoPendiente } from "@/domain/pedido"
import type { Transportista } from "@/domain/transportista"

interface TablaPendientesProps {
  pedidos: PedidoPendiente[]
  transportistas: Transportista[]
  busqueda: string
}

export function TablaPendientes({ pedidos, transportistas, busqueda }: TablaPendientesProps) {
  if (pedidos.length === 0) {
    return (
      <Box bg="white" borderRadius="xl" border="2px solid" borderColor="gray.200" overflow="hidden">
      
      <EmptyState.Root py={12}>
        <EmptyState.Content>
          <EmptyState.Indicator>
            <LuClock />
          </EmptyState.Indicator>
          <VStack textAlign="center">
            <EmptyState.Title>No hay pedidos pendientes</EmptyState.Title>
            <EmptyState.Description>
              {busqueda
                ? "No hay pedidos que coincidan con la búsqueda"
                : "Todos los pedidos fueron asignados o aún no ingresaron compras"}
            </EmptyState.Description>
          </VStack>
        </EmptyState.Content>
      </EmptyState.Root>
      </Box>
    )
  }

  return (
    <Box bg="white" borderRadius="xl" border="2px solid" borderColor="gray.200" overflow="hidden">

    <Table.Root size="md" variant="line" borderBottom="2px solid">
      <Table.Header css={{ "& th": { color: "gray.400", borderColor: "gray.200" } }}>
        <Table.Row bg="white">
          <Table.ColumnHeader>Nº DE SEGUIMIENTO</Table.ColumnHeader>
          <Table.ColumnHeader>CLIENTE</Table.ColumnHeader>
          <Table.ColumnHeader>DESTINO</Table.ColumnHeader>
          <Table.ColumnHeader>PRODUCTO</Table.ColumnHeader>
          <Table.ColumnHeader>TRANSPORTISTA</Table.ColumnHeader>
          <Table.ColumnHeader textAlign="right">ACCIONES</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body css={{ "& td": { borderBottom: "2px solid", borderColor: "gray.200" } }}>
        {pedidos.map((pedido) => (
          <FilaPedido
            key={pedido.nroSeguimiento}
            pedido={pedido}
            transportistasDisponibles={transportistas}
          />
        ))}
      </Table.Body>
    </Table.Root>
    </Box>
  )
}

function FilaPedido({
  pedido,
  transportistasDisponibles = [],
}: {
  pedido: PedidoPendiente
  transportistasDisponibles: Transportista[]
}) {
  const [transportistaElegido, setTransportistaElegido] = useState("")
  const tieneTransportista = transportistaElegido !== ""
  const navigate = useNavigate()

  return (
    <Table.Row>
      <Table.Cell fontWeight="medium">AR-{pedido.nroSeguimiento}</Table.Cell>
      <Table.Cell>{pedido.cliente}</Table.Cell>
      <Table.Cell>{pedido.destino}</Table.Cell>
      <Table.Cell>{pedido.producto}</Table.Cell>
      <Table.Cell>
        <select
          value={transportistaElegido}
          onChange={(e) => setTransportistaElegido(e.target.value)}
          style={{
            padding: "6px 12px",
            borderRadius: "8px",
            border: "1px solid #E2E8F0",
            backgroundColor: "#F7FAFC",
            color: "#1A202C",
            fontSize: "14px",
            outline: "none",
          }}
        >
          <option value="">Sin asignar</option>
          {transportistasDisponibles.map((t) => (
            <option key={t.nombre} value={t.nombre}>
              {t.nombre}
            </option>
          ))}
        </select>
      </Table.Cell>
      <Table.Cell textAlign="right">
        <Button
          size="sm"
          colorPalette="blue"
          disabled={!tieneTransportista}
          borderRadius="lg"
          px={4}
          onClick={() =>
            navigate("/nuevo-envio", {
              state: {
                pedido,
                nombreTransportista: transportistaElegido,
              },
            })
          }
        >
          Confirmar
        </Button>
      </Table.Cell>
    </Table.Row>
  )
}