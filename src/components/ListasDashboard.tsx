import * as React from "react"
import { Flex, Grid, GridItem , Box, Text, Heading} from "@chakra-ui/react"
import { Envio } from "@/domain/envio"


    interface ListasProps{
        items : Envio[]
        titulo  : string
        esDemorado: boolean
    } 
export const Listas = ({items,titulo,esDemorado}:ListasProps) =>{
    if (items.length === 0) {
    return (
      <GridItem bg="white" p="5" borderRadius="md" boxShadow="sm" colSpan={2}>
        <Heading size="md" mb="3" borderBottom="1px solid gray">
          {titulo}
        </Heading>
        <Text color="gray.500" py="4" textAlign="center" fontSize="sm">
          No hay Envios registrados en esta sección.
        </Text>
      </GridItem>
    )
  }

  return(
        <GridItem bg="white" p="5" borderRadius="md" boxShadow="sm" colSpan={2} >
            <Box color="gray">
              <Heading fontWeight="bold" borderBottom="1px solid gray">{titulo}</Heading>
              {items.map(envio => (
              <Flex key={envio.id}  justify="space-between" py="2" borderBottom="1px solid gray">
                <Box>
                  <Text color="gray" fontWeight="bold">ARS-{envio.seguimiento}</Text>
                  <Text >{envio.cliente} - {envio.localidad}</Text>
                </Box>
                <Text  ml="4" whiteSpace="nowrap" color={esDemorado ? "red" : "gray"} fontWeight="bold">
                {esDemorado ? `${envio.diasDemora} Días` : envio.fechaEstimada.toLocaleDateString('es-AR')}
                    </Text>  
                  </Flex>
            ))}
            </Box>
        </GridItem>  
  )  

}