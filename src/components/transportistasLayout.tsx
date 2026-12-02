import { useState } from "react"
import { Outlet } from "react-router-dom"
import type { Transportista } from "@/domain/transportista"
import { transportistaService } from "@/services/transportistaService"
import { useOnInit } from "@/hooks/common"
import { Toast } from '@/components/toast'
import { showToast, useToast } from '@/hooks/useToast'
import { getMensajeError } from '@/utils/errorHandling'

const PAGE_SIZE = 2

export type TransportistasContext = {
    transportistas: Transportista[]
    cargando: boolean
    page: number
    totalPaginas: number
    borrar: (id: number) => Promise<void>
    irAPagina: (page: number) => Promise<void>
}

export const TransportistasLayout = () => {
    const [transportistas, setTransportistas] = useState<Transportista[]>([])
    const [cargando, setCargando] = useState(true)
    const [page, setPage] = useState(1)
    const [total, setTotal] = useState(0)
    const { toast } = useToast()

    const totalPaginas = Math.max(1, Math.ceil(total / PAGE_SIZE))

    const irAPagina = async (nuevaPage: number) => {
        try {
            const resultado = await transportistaService.getTransportistas(nuevaPage, PAGE_SIZE)
            setTransportistas(resultado.transportistas)
            setTotal(resultado.total)
            setPage(nuevaPage)
        } catch (e) {
            showToast(getMensajeError(e), 'error')
        } finally {
            setCargando(false)
        }
    }

    useOnInit(() => irAPagina(1))

    const borrar = async (id: number) => {
        try {
            await transportistaService.borrarTransportista(id)

            const esUltimoDeLaPagina = transportistas.length === 1 && page > 1
            await irAPagina(esUltimoDeLaPagina ? page - 1 : page)
        } catch (e) {
            showToast(getMensajeError(e), 'error')
        }
    }

    return (
        <>
            <Outlet context={{
                transportistas,
                cargando,
                page,
                totalPaginas,
                irAPagina,
                borrar,
            }} />
            <Toast toast={toast} />
        </>
    )
}