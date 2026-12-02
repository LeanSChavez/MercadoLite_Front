export interface EnvioDetalleDTO {
    id: number
    seguimiento: string
    cliente: string
    direccion: string
    localidad: string
    producto: string
    nombreTransportista: string
    fechaEstimada: string | null
    estado: string
}

export interface PedidoParaEnvioDTO {
  seguimiento: string
  cliente: string
  direccion: string
  localidad: string
  producto: string
}

export type CrearEnvioDTO = Omit<EnvioDetalleDTO, "id" | "estado">;

export const FORMULARIO_VACIO: CrearEnvioDTO = {
  seguimiento: "",
  cliente: "",
  direccion: "",
  localidad: "",
  producto: "",
  nombreTransportista: "",
  fechaEstimada: "",
};

export type CampoTexto = Exclude<keyof CrearEnvioDTO, "fechaEstimada">;

export const CAMPOS: { clave: CampoTexto; etiqueta: string }[] = [
  { clave: "seguimiento", etiqueta: "Nº de seguimiento" },
  { clave: "cliente", etiqueta: "Cliente" },
  { clave: "direccion", etiqueta: "Dirección" },
  { clave: "localidad", etiqueta: "Localidad" },
  { clave: "producto", etiqueta: "Producto" },
];