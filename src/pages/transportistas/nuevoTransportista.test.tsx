import { beforeEach, describe, expect, test, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import { render, screen, waitFor } from '@/tests/custom-render'
import { transportistaService } from '@/services/transportistaService'
import { Transportista } from '@/domain/transportista'
import { NuevoTransportistaPage } from './nuevoTransportista'
import { Route, Routes } from 'react-router-dom'
import { TransportistasLayout } from '@/components/transportistasLayout'

const renderFormulario = () =>
  render(
    <Routes>
      <Route element={<TransportistasLayout />}>
        <Route path="/" element={<NuevoTransportistaPage />} />
      </Route>
    </Routes>,
  )

describe('NuevoTransportistaPage', () => {
  beforeEach(() => {
    vi.spyOn(transportistaService, 'getTransportistas').mockResolvedValue({
      transportistas: [],
      hasMore: false,
      total: 0,
    })
  })

  test('al guardar vacío muestra los tres errores', async () => {
    renderFormulario()

    await userEvent.click(screen.getByRole('button', { name: 'Guardar' }))

    await waitFor(() => {
      expect(screen.getByText('El nombre es obligatorio')).toBeInTheDocument()
      expect(screen.getByText('El telefono es obligatorio')).toBeInTheDocument()
      expect(screen.getByText('Indica al menos una zona de cobertura')).toBeInTheDocument()
    })
  })

  test('al guardar vacío no llama al service', async () => {
    const crear = vi.spyOn(transportistaService, 'crearTransportista')

    renderFormulario()

    await userEvent.click(screen.getByRole('button', { name: 'Guardar' }))

    expect(crear).not.toHaveBeenCalled()
  })

  test('al guardar con datos válidos llama al service con los datos traducidos', async () => {
    const crear = vi
      .spyOn(transportistaService, 'crearTransportista')
      .mockResolvedValue(new Transportista('Urbano', '011-4000-1000', ['CABA', 'La Plata'], true))

    renderFormulario()

    await userEvent.type(screen.getByPlaceholderText('Nombre del transportista'), 'Urbano')
    await userEvent.type(screen.getByPlaceholderText('0800-000-000'), '011-4000-1000')
    await userEvent.type(screen.getByPlaceholderText('Ej: Nacional, AMBA'), 'CABA, La Plata')

    await userEvent.click(screen.getByRole('button', { name: 'Guardar' }))

    await waitFor(() => {
      expect(crear).toHaveBeenCalledWith('Urbano', '011-4000-1000', ['CABA', 'La Plata'], true)
    })
  })
})