import { beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, waitFor } from '@/tests/custom-render'
import { transportistaService } from '@/services/transportistaService'
import { Transportista } from '@/domain/transportista'
import { TransportistasPage } from './transportistas'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router-dom'
import { TransportistasLayout } from '@/components/transportistasLayout'

const andreani = new Transportista('Andreani', '11 4000-1000', ['CABA', 'GBA Norte'], true)
andreani.id = 1

const oca = new Transportista('OCA', '11 4000-2000', ['La Plata'], false)
oca.id = 2


const MOCK_TRANSPORTISTAS = [andreani, oca]


const renderListado = () =>
  render(
    <Routes>
      <Route element={<TransportistasLayout />}>
        <Route path="/" element={<TransportistasPage />} />
      </Route>
    </Routes>,
  )

describe('TransportistasPage', () => {
  beforeEach(() => {
    vi.spyOn(transportistaService, 'getTransportistas').mockResolvedValue({
      transportistas: MOCK_TRANSPORTISTAS,
      hasMore: false,
      total: 2,
    })
  })

  test('muestra los transportistas que devuelve el service', async () => {
    renderListado()

    await waitFor(() => {
      expect(screen.getByText('Andreani')).toBeInTheDocument()
      expect(screen.getByText('OCA')).toBeInTheDocument()
    })
  })

  test('muestra el estado traducido y las coberturas unidas', async () => {
    renderListado()

    await waitFor(() => {
      expect(screen.getByText('Activo')).toBeInTheDocument()
      expect(screen.getByText('Inactivo')).toBeInTheDocument()
      expect(screen.getByText('CABA, GBA Norte')).toBeInTheDocument()
    })
  })

  test('muestra un cartel cuando no hay transportistas', async () => {
    vi.spyOn(transportistaService, 'getTransportistas').mockResolvedValue({
      transportistas: [],
      hasMore: false,
      total: 0,
    })

    renderListado()

    await waitFor(() => {
      expect(screen.getByText('No hay transportistas cargados')).toBeInTheDocument()
      expect(screen.queryByRole('table')).not.toBeInTheDocument()
    })
  })

  test('no muestra los controles de paginado cuando entra todo en una pagina', async () => {
    renderListado()

    await waitFor(() => {
      expect(screen.getByText('Andreani')).toBeInTheDocument()
    })

    expect(screen.queryByRole('button', { name: 'Siguiente' })).not.toBeInTheDocument()
  })

  test('al borrar, la fila desaparece de la tabla', async () => {
    

    vi.spyOn(transportistaService, 'getTransportistas')
      .mockResolvedValueOnce({ transportistas: [andreani, oca], hasMore: false, total: 2 })
      .mockResolvedValueOnce({ transportistas: [oca], hasMore: false, total: 1 })

    vi.spyOn(transportistaService, 'borrarTransportista').mockResolvedValue(undefined)

    renderListado()

    await waitFor(() => {
      expect(screen.getByText('Andreani')).toBeInTheDocument()
    })

    const botonesEliminar = screen.getAllByRole('button', { name: 'Eliminar' })
    await userEvent.click(botonesEliminar[0])

    await waitFor(() => {
      expect(screen.queryByText('Andreani')).not.toBeInTheDocument()
      expect(screen.getByText('OCA')).toBeInTheDocument()
    })
  })

  test('al ir a la pagina 2, reemplaza la lista en vez de sumarla', async () => {
    

    vi.spyOn(transportistaService, 'getTransportistas')
      .mockResolvedValueOnce({ transportistas: [andreani], hasMore: true, total: 3 })
      .mockResolvedValueOnce({ transportistas: [oca], hasMore: false, total: 3 })

    renderListado()

    await waitFor(() => {
      expect(screen.getByText('Andreani')).toBeInTheDocument()
    })

    await userEvent.click(screen.getByRole('button', { name: '2' }))

    await waitFor(() => {
      expect(screen.getByText('OCA')).toBeInTheDocument()
      expect(screen.queryByText('Andreani')).not.toBeInTheDocument()
    })
  })
})