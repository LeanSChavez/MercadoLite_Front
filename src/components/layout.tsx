import { Box, Flex, Text, VStack } from '@chakra-ui/react'
import { NavLink, Outlet } from 'react-router-dom'

const ITEMS = [
  { to: '/', texto: 'Dashboard' },
  { to: '/pendientes', texto: 'Pendientes' },
  { to: '/envios', texto: 'Envíos' },
  { to: '/transportistas', texto: 'Transportistas' },
]


export const Layout = () => {
    return (
        <Flex minH="100vh">
            <Box w="220px" bg="white" borderRight="1px solid" borderColor="gray.200" p={4}>
                <Flex align="center" gap={2} mb={8}>
                    <Flex
                        w="28px"
                        h="28px"
                        bg="blue.600"
                        color="white"
                        borderRadius="md"
                        align="center"
                        justify="center"
                        fontWeight="bold"
                        fontSize="sm"
                    >
                        E
                    </Flex>
                    <Text fontWeight="bold" fontSize="lg">Envíos</Text>
                </Flex>

                <VStack align="stretch" gap={1}>
                    {ITEMS.map((item) => (
                        <NavLink key={item.to} to={item.to}>
                            {({ isActive }) => (
                                <Box
                                    px={3}
                                    py={2}
                                    borderRadius="md"
                                    fontSize="sm"
                                    fontWeight={isActive ? 'semibold' : 'normal'}
                                    color={isActive ? 'blue.600' : 'gray.700'}
                                    bg={isActive ? 'blue.50' : 'transparent'}
                                >
                                    {item.texto}
                                </Box>
                            )}
                        </NavLink>
                    ))}
                </VStack>
            </Box>

            <Box flex="1" bg="gray.50">
                <Outlet></Outlet>
            </Box>
        </Flex>
    )
}