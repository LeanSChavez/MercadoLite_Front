// biome-ignore assist/source/organizeImports: <explanation>
import { Route, Routes } from 'react-router-dom'
import { Menu } from './pages/dashboard/dashboard'
import { TransportistasPage } from './pages/transportistas/transportistas'
import { NuevoTransportistaPage } from './pages/transportistas/nuevoTransportista'
import { NuevoEnvioPage } from './pages/nuevoEnvio/nuevoEnvio'
import { Layout } from './components/layout'
import { TransportistasLayout } from "@/components/transportistasLayout"
import { NotFoundPage } from './pages/pageError/pageError'
import { SharedPage } from './pages/sharedPage/sharedPage'
import { envioService } from './services/envioService'
import { pedidoService } from './services/pedidoService'
import type { Envio } from './domain/envio'
import type { PedidoPendiente } from './domain/pedido'

export const Routing = () => (

    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Menu/>} />
        <Route 
          path="/envios" 
          element={
            <SharedPage<Envio> 
              key="envios" 
              esEnvios={true} 
              busquedaInicial={envioService.getEnvios}
              metodoBusqueda={envioService.getEnvios}
            />
          } 
        />
        <Route 
          path="/pendientes" 
          element={
            <SharedPage<PedidoPendiente> 
              key="pendientes" 
              esEnvios={false} 
              busquedaInicial={(filtro, page) => pedidoService.getPedidos(filtro, page)} 
              metodoBusqueda={(filtro, page) => pedidoService.getPedidos(filtro, page)} 
            />
          } 
        />

        <Route path="/envios/:id" element={<NuevoEnvioPage />} />
        <Route path="/nuevo-envio" element={<NuevoEnvioPage />} />
        
        <Route element={<TransportistasLayout />}>
          <Route path="/transportistas" element={<TransportistasPage />} />
          <Route path="/transportistas/nuevo" element={<NuevoTransportistaPage />} />
          <Route path="/transportistas/:id" element={<NuevoTransportistaPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
      
    </Routes>
    
)