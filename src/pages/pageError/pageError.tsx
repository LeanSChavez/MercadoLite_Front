import * as React from "react"
import { Box, Heading, Text, Button,Flex} from '@chakra-ui/react'
import { useNavigate } from "react-router-dom"

export const NotFoundPage = () => {
const navigate = useNavigate()


const aInicio = () => {
navigate('/')
}
return (
    <Box p="8">
      <Flex
        direction="column"
        align="center"
        justify="center"
        bg="white"
        p="10"
        borderRadius="xl"
        border="1px solid"
        borderColor="gray.200"
        boxShadow="sm"
        textAlign="center"
        minH="300px"
      >
        <Text fontSize="xl" fontWeight="bold" color="black" mb="2">
          Página no encontrada
        </Text>
        <Text color="gray" fontSize="sm" mb="6">
          La ruta a la que intentás acceder no existe o fue movida.
        </Text>
        <Button
          bg="black"
          color="white"
          _hover={{ bg:"gray"}}
          px="6"
          onClick={ aInicio}
        >
          Volver al Inicio
        </Button>
      </Flex>
    </Box>
  )}