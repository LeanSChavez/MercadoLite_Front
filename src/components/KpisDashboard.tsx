import * as React from "react"
import { Flex, Grid, GridItem , Box, Text, Heading} from "@chakra-ui/react"
import { Envio } from "@/domain/envio"
import type { KPIDashboard } from "@/dtos/dashboardDTO"

    interface KpisProps{
        valor?: number
        titulo  : string
        esDemorado: boolean
    } 
export const KPIS = ({valor,titulo,esDemorado}:KpisProps) =>{
  const numero = valor ?? 0
 if (numero === 0){
  return(
                 <GridItem bg="white" p="5" borderRadius="xl" boxShadow="sm" >
                <Box color="black">
              <Text  fontWeight="bold" color="gray">No hay: {titulo}</Text>
                </Box>
              </GridItem>
  )
 }

  return (

             <GridItem bg="white" p="5" borderRadius="xl" boxShadow="sm" >
                <Box color="black">
              <Text   fontSize="3xl" fontWeight="bold" color={esDemorado ? "red" : "black"}>{valor}</Text>
              <Text  fontWeight="bold" color="gray">{titulo}</Text>
                </Box>
              </GridItem>
  
  )


}