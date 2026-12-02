import type {Transportista} from '@/domain/transportista'
import { Badge, Button, Table } from '@chakra-ui/react'

type TransportistaRowProps = {
    transportista: Transportista
    onBorrar: (id: number) => void
    onEditar: (id: number) => void
}

export const TransportistaRow = ({transportista, onBorrar, onEditar}: TransportistaRowProps) => { 
    return(
        <Table.Row>
            <Table.Cell fontWeight="semibold">{transportista.nombre}</Table.Cell>
            <Table.Cell>{transportista.telefono}</Table.Cell>
            <Table.Cell>{transportista.textoCoberturas}</Table.Cell>
            <Table.Cell>
                <Badge colorPalette={transportista.activo ? 'green' : 'gray'} variant="subtle" borderRadius="full" px={2}>
                    {transportista.activo ? 'Activo' : 'Inactivo'}
                </Badge>
            </Table.Cell>
            <Table.Cell textAlign="right">
                <Button variant="plain" size="sm" color="blue.600" mr={3} onClick={() => onEditar(transportista.id)}>
                    Editar
                </Button>
                <Button variant="plain" size="sm" color="red.500" onClick={() => onBorrar(transportista.id)}>
                    Eliminar
                </Button>
            </Table.Cell>
        </Table.Row>
    )
}