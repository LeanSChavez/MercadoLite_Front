import { transportistaService } from '@/services/transportistaService'
import {Box, Heading, Input, Text, Button, Flex, NativeSelect} from '@chakra-ui/react'
import { useEffect, useState} from "react"
import { useNavigate, useParams, useOutletContext, Link } from 'react-router-dom'
import type { TransportistasContext } from '@/components/transportistasLayout'

export const NuevoTransportistaPage = () => {
    const [nombre, setNombre] = useState('')
    const [telefono, setTelefono] = useState('')
    const [cobertura, setCobertura] = useState('')
    const [estado, setEstado] = useState('activo')
    const navigate= useNavigate()
    const [errores, setErrores]= useState<Record<string, string>>({})
    const { page, irAPagina } = useOutletContext<TransportistasContext>()
    const {id} = useParams()
    const estaEditando= id !== undefined

    useEffect(() => {
        if (id === undefined) return

        const traerTransportista = async () => {
            const transportista= await transportistaService.getTransportistaPorId(Number(id))
            setNombre(transportista.nombre)
            setTelefono(transportista.telefono)
            setCobertura(transportista.textoCoberturas)
            setEstado(transportista.activo ? 'activo' : 'inactivo')
        }
        traerTransportista()
    }, [id]
    )

    const validar =() : boolean => {
        const nuevos : Record<string, string> = {}

        if(nombre.trim() === ''){
            nuevos.nombre= "El nombre es obligatorio"
        }

        if (telefono.trim() === ''){
            nuevos.telefono= "El telefono es obligatorio"
        }

        if (cobertura.trim() === ''){
            nuevos.cobertura= "Indica al menos una zona de cobertura"
        }

        setErrores(nuevos)
        return Object.keys(nuevos).length === 0
    }


    const guardar= async () => {
        if(!validar()) return
        
        const coberturas = cobertura.split(',').map((c) => c.trim())
        const activo = estado === 'activo'

        try{
            if(estaEditando){
                await transportistaService.actualizarTransportista(Number(id), nombre, telefono, coberturas, activo)
            } else {
            await transportistaService.crearTransportista(nombre, telefono, coberturas, activo)
            }
            await irAPagina(page)
            navigate('/transportistas')
        } catch (e){
            setErrores({ nombre: (e as Error).message })
        }
    }

    return (
        <Box p={8} color="gray.900">
            <Link to= "/transportistas">
                <Text fontSize="sm" color="gray.600" mb={1}>← Volver a transportistas</Text>
            </Link>
            <Heading size="lg" fontWeight="bold" mb={5}>
                {estaEditando ? 'Editar transportista' : 'Nuevo transportista'}
            </Heading>

        <Box bg="white" p={6} borderRadius="xl" border="1px solid" borderColor="gray.200" maxW="560px">

        <Box mb={4}>
            <Text mb={1} fontWeight="medium" fontSize="sm">Nombre</Text>
            <Input
                value={nombre}
                onChange= {(e) => setNombre(e.target.value)}
                placeholder= "Nombre del transportista"
                borderColor="gray.200"
            />
            {errores.nombre && <Text color="red.500" fontSize="sm" mt={1}>{errores.nombre}</Text>}
        </Box>

        <Box mb={4}>
            <Text mb={1} fontWeight="medium" fontSize="sm">Telefono</Text>
            <Input
                value={telefono}
                onChange= {(e) => setTelefono(e.target.value)}
                placeholder= "0800-000-000"
                borderColor="gray.200"
            />
            {errores.telefono && <Text color="red.500" fontSize="sm" mt={1}>{errores.telefono}</Text>}
        </Box>
        <Box mb={4}>
            <Text mb={1} fontWeight="medium" fontSize="sm">Cobertura</Text>
            <Input
                value={cobertura}
                onChange= {(e) => setCobertura(e.target.value)}
                placeholder= "Ej: Nacional, AMBA"
                borderColor="gray.200"
            />
            {errores.cobertura && <Text color="red.500" fontSize="sm" mt={1}>{errores.cobertura}</Text>}
        </Box>
       
        <Box mb={4}>
            <Text mb={1} fontWeight="medium" fontSize="sm">Estado</Text>
            <NativeSelect.Root>
                <NativeSelect.Field value={estado} onChange={(e) => setEstado(e.target.value)}>
                    <option value="activo">Activo</option>
                    <option value="inactivo">Inactivo</option>
                </NativeSelect.Field>
                <NativeSelect.Indicator />
            </NativeSelect.Root>
        </Box>

        <Box borderTop="1px solid" borderColor="gray.200" mt={6} pt={4}>
        <Flex justify="flex-end" gap={3}>
            <Button variant="outline" onClick={() => navigate('/transportistas')}>
                Cancelar
            </Button>
            <Button colorPalette="blue" onClick={guardar}>
                Guardar
            </Button>
        </Flex>
        </Box>

        </Box>

        </Box>
    )
}