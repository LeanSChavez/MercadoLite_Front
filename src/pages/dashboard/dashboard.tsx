import * as React from "react"
import { Grid, GridItem, Alert, AlertTitle, AlertDescription, Box, Spinner, Flex, VStack} from "@chakra-ui/react"
import { Envio } from "@/domain/envio"
import { useState } from "react"
import { dashboardService } from "@/services/dashboardService"
import { useOnInit } from "@/hooks/common"
import type { KPIDashboard } from "@/dtos/dashboardDTO"
import { Listas } from "@/components/ListasDashboard"
import { KPIS } from "@/components/KpisDashboard"

export const Menu = () => {
  const [demorados, setDemorados] = useState<Envio[]>([])
  const [proximos, setProximos] = useState<Envio[]>([])
  const [kpis, setKpis] = useState<KPIDashboard| null>(null)
  const [cargando, setCargando] = useState<boolean>(true) 
  const [backCaido, setBackCaido] = useState<boolean>(false)
      const cargarDash = async () => {
      try{
        const demorados = await dashboardService.getDemorados()
        const proximos = await dashboardService.getProximos()
        const kpis = await dashboardService.getKpis()
        setDemorados(demorados)
        setProximos(proximos)
        setKpis(kpis)
        setBackCaido(false)
      } catch (error) {
        setBackCaido(true)
        console.error("Error al conectar con el backend: ", error)
      }finally {
      setCargando(false)
      }
}

useOnInit(async () =>{
cargarDash()
const carga = setInterval(() =>{
  cargarDash()
},20000)

return () => clearInterval(carga)
})

if (backCaido) {
  return (
  <Box p="8">
      <Alert.Root status="error" borderRadius="xl"  mb="6"  boxShadow="sm" p="6" >
                <VStack align="center" justify="center" w="full" gap="2"> 
          <Box  mb="1">
            <Alert.Indicator />
          </Box>
          <Alert.Content textAlign="center">
            <Alert.Title fontWeight="bold" fontSize="md">
              Servidor fuera de servicio
            </Alert.Title>
            <Alert.Description fontSize="sm">
              Disculpa por el error, pronto solucionaremos el problema.
            </Alert.Description>
          </Alert.Content>
        </VStack>
      </Alert.Root>
    </Box>
  )
}
if (cargando) {
  return (
    <Flex justify="center" align="center" minH="300px">
      <Spinner size="xl" color="blue.500" />
    </Flex>
  )
}

return (
  
    <Grid
    templateColumns="repeat(4, 1fr)"
    gap="6"
    p="8"
    >
    <KPIS
    valor = {kpis?.pendienteEnvios}
    titulo="Pendientes de envio"
    esDemorado={false}>
    </KPIS>
    <KPIS
    valor = {kpis?.enCamino}
    titulo="En camino"
    esDemorado={false}>
    </KPIS>
     <KPIS
    valor = {kpis?.entregadosHoy}
    titulo="Entregados Hoy"
    esDemorado={false}>
    </KPIS>
     <KPIS
    valor = {kpis?.demorados}
    titulo="Demorados"
    esDemorado={true}>
    </KPIS>
   
    <Listas
    titulo="Demorados"
    items={demorados}
    esDemorado = {true}>
    </Listas>
    <Listas
    titulo="Proximas entregas"
    items={proximos}
    esDemorado = {false}>
    </Listas>
    </Grid>
)  
}

