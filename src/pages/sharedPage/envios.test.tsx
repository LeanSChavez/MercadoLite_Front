// biome-ignore assist/source/organizeImports: <explanation>
import { describe, expect, test, vi, beforeEach } from 'vitest'
import { render, screen, waitFor, fireEvent } from '@/tests/custom-render'
import { envioService } from '@/services/envioService'
import { EstadoEnvio } from '@/domain/envio'
import '@testing-library/jest-dom/vitest'
import { SharedPage } from './sharedPage'
import { envioPageFromJSON } from '@/dtos/envioPageDTO'
import type { Envio } from '@/domain/envio'
import type { PageDTO } from '@/dtos/PageDto'

const MOCK_ENVIOS_PAGE: PageDTO<Envio> = {
  content: [
    envioPageFromJSON({
      id: 1,
      seguimiento: '001',
      cliente: 'Juan Perez',
      localidad: 'CABA',
      estado: EstadoEnvio.EN_CAMINO,
      nombreTransportista: 'Andreani',
      fechaEstimada: '2026-10-20',
    }),
    envioPageFromJSON({
      id: 2,
      seguimiento: '002',
      cliente: 'Maria Gomez',
      localidad: 'Cordoba',
      estado: EstadoEnvio.DEMORADO,
      nombreTransportista: 'OCA',
      fechaEstimada: '2026-10-18',
    }),
  ],
  page: 0,
  size: 10,
  totalElements: 2,
  totalPages: 1,
}

const MOCK_PAGE_VACIA: PageDTO<Envio> = {
  content: [],
  page: 0,
  size: 10,
  totalElements: 0,
  totalPages: 1,
}

describe('SharedPage - Modo Envíos', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  test('La página inicia y muestra los envíos recibidos del servicio', async () => {
    vi.spyOn(envioService, 'getEnvios').mockResolvedValue(MOCK_ENVIOS_PAGE)

    render(
      <SharedPage<Envio>
        esEnvios={true}
        busquedaInicial={(filtro, page) => envioService.getEnvios(filtro, page)}
        metodoBusqueda={(filtro, page) => envioService.getEnvios(filtro, page)}
      />
    )

    await waitFor(() => {
      expect(screen.getByText('AR-001')).toBeInTheDocument()
      expect(screen.getByText('AR-002')).toBeInTheDocument()
    })
  })

  test('Si no hay envíos, muestra el cartel especial', async () => {
    vi.spyOn(envioService, 'getEnvios').mockResolvedValue(MOCK_PAGE_VACIA)

    render(
      <SharedPage<Envio>
        esEnvios={true}
        busquedaInicial={(filtro, page) => envioService.getEnvios(filtro, page)}
        metodoBusqueda={(filtro, page) => envioService.getEnvios(filtro, page)}
      />
    )

    await waitFor(() => {
      expect(screen.getByText('No hay envios cargados')).toBeInTheDocument()
      expect(screen.getByText('Ajusta el filtro o crea envios en la pantalla "Pendientes"')).toBeInTheDocument()
      expect(screen.queryByRole('table')).not.toBeInTheDocument()
    })
  })

  test('Filtrar mediante el Input de búsqueda llama al método de búsqueda con debounce', async () => {
    const getEnviosSpy = vi.spyOn(envioService, 'getEnvios').mockImplementation(async (filtro) => {
      if (filtro === 'Juan') {
        return {
          ...MOCK_ENVIOS_PAGE,
          content: [MOCK_ENVIOS_PAGE.content[0]],
          totalElements: 1,
        }
      }
      return MOCK_ENVIOS_PAGE
    })

    render(
      <SharedPage<Envio>
        esEnvios={true}
        busquedaInicial={(filtro, page) => envioService.getEnvios(filtro, page)}
        metodoBusqueda={(filtro, page) => envioService.getEnvios(filtro, page)}
      />
    )

    await waitFor(() => {
      expect(screen.getByText('AR-001')).toBeInTheDocument()
    })

    const inputBusqueda = screen.getByTestId('input-busqueda')
    fireEvent.change(inputBusqueda, { target: { value: 'Juan' } })

    await waitFor(
      () => {
        expect(getEnviosSpy).toHaveBeenCalledWith('Juan', 0)
        expect(screen.getByText('AR-001')).toBeInTheDocument()
        expect(screen.queryByText('AR-002')).not.toBeInTheDocument()
      },
      { timeout: 3000 }
    )
  })

  test('Muestra el estado de error si el servicio falla al cargar los envíos', async () => {
    vi.spyOn(envioService, 'getEnvios').mockRejectedValue(new Error('500 Internal Server Error'))

    render(
      <SharedPage<Envio>
        esEnvios={true}
        busquedaInicial={(filtro, page) => envioService.getEnvios(filtro, page)}
        metodoBusqueda={(filtro, page) => envioService.getEnvios(filtro, page)}
      />
    )

    await waitFor(() => {
      expect(screen.getByText('Error al conectar con el servidor')).toBeInTheDocument()
      expect(screen.getByText('No se pudieron cargar los datos, contacte al Administrador del sistema.')).toBeInTheDocument()
    })
  })
})