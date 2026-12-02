import { Box } from '@chakra-ui/react'
import type { ToastMessage } from '@/hooks/useToast'

const COLORES = {
  success: 'green',
  error: 'red',
  warning: 'orange',
  info: 'blue',
} as const

type ToastProps = {
  toast: ToastMessage | null
}

export const Toast = ({ toast }: ToastProps) => {
  if (!toast) {
    return null
  }

  const color = COLORES[toast.type]

  return (
    <Box
      data-testid="toast"
      position="fixed"
      top="20px"
      right="20px"
      zIndex={9999}
      maxW="350px"
      px={4}
      py={3}
      borderRadius="md"
      boxShadow="lg"
      bg={`${color}.500`}
      color="white"
      fontSize="sm"
      fontWeight="medium"
    >
      {toast.message}
    </Box>
  )
}