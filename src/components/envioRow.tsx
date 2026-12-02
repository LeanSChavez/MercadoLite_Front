// biome-ignore assist/source/organizeImports: <explanation>
import { type Envio, EstadoEnvio } from "@/domain/envio"
import { Badge, Button, Flex, Table } from "@chakra-ui/react"
import { useNavigate} from "react-router-dom"

interface EnvioRowProps{
    envio: Envio
    onEntregar: (id:number) => void
}
export const EnvioRow = ({envio, onEntregar}: EnvioRowProps) => {
    const navigate= useNavigate()
    return(
        <Table.Row bg="white" fontSize="1rem">
            <Table.Cell fontWeight="bold">AR-{envio.seguimiento}</Table.Cell>
            <Table.Cell>{envio.cliente}</Table.Cell>
            <Table.Cell>{envio.localidad}</Table.Cell>
            <Table.Cell>
                <BadgeEstado estado={envio.estadoEnvio}/>
            </Table.Cell>
            <Table.Cell>{envio.transportista.nombre}</Table.Cell>
            <Table.Cell>{envio.fechaEstimada.toLocaleDateString()}</Table.Cell>
            <Table.Cell >
                <Flex direction="column">
                    <Flex justifyContent="flex-end" marginRight="-2">
                        <Button variant="plain" color="blue.600" fontWeight="bold" onClick={() => navigate(`/envios/${envio.id}?modo=ver`)}>
                            Ver
                        </Button>
                        <Button variant="plain" color="blue.600" fontWeight="bold" disabled={envio.estadoEnvio === EstadoEnvio.ENTREGADO} onClick={() => 
                            navigate(`/envios/${envio.id}?modo=editar`)}>
                            Editar
                        </Button>
                    </Flex>
                    <Flex justifyContent="flex-end" mr="8px">     
                        <Button background="blue.600" fontWeight="bold"  disabled={envio.estadoEnvio === "ENTREGADO"} onClick={() => 
                            onEntregar(envio.id) }>Entregar</Button>
                    </Flex>
                </Flex>
            </Table.Cell>
        </Table.Row>
    )
}

const ESTILO_ESTADO: Record<EstadoEnvio, { bg: string; color: string }> = {
  [EstadoEnvio.EN_CAMINO]:  { bg: "orange.200", color: "orange.800" },
  [EstadoEnvio.DEMORADO]:   { bg: "red.200", color: "red.700" },
  [EstadoEnvio.ENTREGADO]:  { bg: "green.200", color: "green.700" },
}

export const BadgeEstado = ({ estado }: { estado: EstadoEnvio }) => {
  const estilo = ESTILO_ESTADO[estado]

  return (
    <Badge
      bg={estilo.bg}
      color={estilo.color}
      borderRadius="full"
      px={3}
      py={1}
      fontWeight="bold"
    >
    {estado ? estado.replace("_", " ") : estado}    
    </Badge>
  )
}