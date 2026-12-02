// biome-ignore assist/source/organizeImports: <explanation>
import { EstadoEnvio } from "@/domain/envio"
import { Box, Button, Flex, Heading, Input, Menu, Table, EmptyState, VStack} from "@chakra-ui/react"
import { useState } from "react"

interface BotonFiltroProps {
  estadoSeleccionado: string
  onSeleccionarEstado: (estado: string) => void
}
export const BotonFiltro = ({ estadoSeleccionado,onSeleccionarEstado }:BotonFiltroProps) =>{
    
    
    return(
        <Menu.Root>
            <Menu.Trigger asChild>
                <Button
                    variant="outline"
                    size="sm"
                    bg="white"
                    borderRadius="full"
                    color="black"
                    textTransform="capitalize"
                >
                    Estado: {estadoSeleccionado === "" ? "Todos" : estadoSeleccionado.replace("_", " ").toLowerCase()}                
                    </Button>
            </Menu.Trigger>
            <Menu.Positioner>
                <Menu.Content>
                    <Menu.Item value="TODOS" onSelect={() => onSeleccionarEstado("")}>
                        Todos
                    </Menu.Item>
                    {Object.values(EstadoEnvio).map((estado) => (
                        <Menu.Item
                            key={estado}
                            value={estado}
                            onSelect={() => onSeleccionarEstado(estado)}
                            textTransform="capitalize"
                        >
                            {estado.replace("_", " ").toLowerCase()}
                        </Menu.Item>
                    ))}
                </Menu.Content>
            </Menu.Positioner>
        </Menu.Root>
    )
}