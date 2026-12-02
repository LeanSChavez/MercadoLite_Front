import { TransportistaRow } from "@/components/transportistaRow"
import { Box, Flex, Heading, Table, Button, Text } from '@chakra-ui/react'
import { useNavigate, useOutletContext } from "react-router-dom"
import type { TransportistasContext } from "@/components/transportistasLayout"

export const TransportistasPage = () => {
        const { transportistas, cargando, page, totalPaginas, irAPagina, borrar } =    
        useOutletContext<TransportistasContext>()

    const navigate = useNavigate()

    const editar = (id: number) => {
        navigate(`/transportistas/${id}`)
    }

    if (cargando) {
        return <p>Cargando transportistas...</p>
    }

    return (
    <Box p={8} mx="auto" color="gray.900">
        <Flex justify="space-between" align="center">
            <Heading size="lg" fontWeight="bold">
                Transportistas
            </Heading>
            <Button colorPalette="blue" size="sm" onClick={() => navigate('/transportistas/nuevo')}>
                + Nuevo transportista
            </Button>
        </Flex>

        <Box mt="30px" bg="white" borderRadius="xl" border="2px solid" borderColor="gray.200" overflow="hidden">
            {transportistas.length === 0 ? (
                <Box p={10} textAlign="center" color="gray.500">
                    <Text fontWeight="medium">No hay transportistas cargados</Text>
                    <Text fontSize="sm">Creá uno con el botón "Nuevo transportista"</Text>
                </Box>
            ) : (
                <Table.Root size="sm" variant="line">
                    <Table.Header css= {{"& th": {color: "gray.400"} }}>
                        <Table.Row bg="white">
                            <Table.ColumnHeader>NOMBRE</Table.ColumnHeader>
                            <Table.ColumnHeader>TELÉFONO</Table.ColumnHeader>
                            <Table.ColumnHeader>COBERTURA</Table.ColumnHeader>
                            <Table.ColumnHeader>ESTADO</Table.ColumnHeader>
                            <Table.ColumnHeader textAlign="right">ACCIONES</Table.ColumnHeader>
                        </Table.Row>
                    </Table.Header>
                    <Table.Body>
                        {transportistas.map((transportista) => (
                            <TransportistaRow key={transportista.id} transportista={transportista} onBorrar={borrar} onEditar={editar} />
                        ))}
                    </Table.Body>
                </Table.Root>
            )}

            {totalPaginas > 1 && (
                <Flex p={3} justify="center" gap={2} borderTop="1px solid" borderColor="gray.200">
                    <Button
                        size="sm"
                        variant="outline"
                        disabled={page === 1}
                        onClick={() => irAPagina(page - 1)}
                    >
                        Anterior
                    </Button>

                    {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((nro) => (
                        <Button
                            key={nro}
                            size="sm"
                            variant={nro === page ? 'solid' : 'outline'}
                            colorPalette="blue"
                            onClick={() => irAPagina(nro)}
                        >
                            {nro}
                        </Button>
                    ))}

                    <Button
                        size="sm"
                        variant="outline"
                        disabled={page === totalPaginas}
                        onClick={() => irAPagina(page + 1)}
                    >
                        Siguiente
                    </Button>
                </Flex>
            )}

        </Box>
    </Box>
    )
}