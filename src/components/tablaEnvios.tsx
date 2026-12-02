// biome-ignore assist/source/organizeImports: <explanation>
import { Box, Button, EmptyState, Table, VStack } from "@chakra-ui/react"
import type { Envio } from "@/domain/envio"
import { EnvioRow } from "@/components/envioRow"
import { LuShoppingCart } from "react-icons/lu"
import { useNavigate } from "react-router-dom"

interface TablaEnviosProps {
  envios: Envio[]
  onEntregar: (id: number) => void
}

export const TablaEnvios = ({ envios, onEntregar }: TablaEnviosProps) => {
  const navigate = useNavigate()

  return (
    <Box bg="white" borderRadius="xl" border="2px solid" borderColor="gray.200" overflow="hidden">
      {envios.length > 0 ? (
        <Table.Root size="md" variant="line" borderBottom="2px solid">
          <Table.Header css={{ "& th": { color: "gray.400", borderColor: "gray.200" } }}>
            <Table.Row bg="white">
              <Table.ColumnHeader>Nº DE SEGUIMIENTO</Table.ColumnHeader>
              <Table.ColumnHeader>CLIENTE</Table.ColumnHeader>
              <Table.ColumnHeader>DESTINO</Table.ColumnHeader>
              <Table.ColumnHeader>ESTADO</Table.ColumnHeader>
              <Table.ColumnHeader>TRANSPORTISTA</Table.ColumnHeader>
              <Table.ColumnHeader>FECHA ESTIMADA</Table.ColumnHeader>
              <Table.ColumnHeader textAlign="right">ACCIONES</Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body css={{ "& td": { borderBottom: "2px solid", borderColor: "gray.200" } }}>
            {envios.map((envio) => (
              <EnvioRow key={envio.id} envio={envio} onEntregar={onEntregar} />
            ))}
          </Table.Body>
        </Table.Root>
      ) : (
        <EmptyState.Root>
          <EmptyState.Content>
            <EmptyState.Indicator>
              <LuShoppingCart />
            </EmptyState.Indicator>
            <VStack textAlign="center">
              <EmptyState.Title>No hay envios cargados</EmptyState.Title>
              <EmptyState.Description>
                Ajusta el filtro o crea envios en la pantalla "Pendientes"
              </EmptyState.Description>
            </VStack>
            <Button variant="plain" color="blue.600" fontWeight="bold" onClick={() => navigate('/pendientes')}>
              Ir a pendientes
            </Button>
          </EmptyState.Content>
        </EmptyState.Root>
      )}
    </Box>
  )
}